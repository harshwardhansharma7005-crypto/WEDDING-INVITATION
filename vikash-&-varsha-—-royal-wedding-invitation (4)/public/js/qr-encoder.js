/**
 * Pure-JS ISO/IEC 18004 QR Code Generator (Byte mode, ECC Level M, Versions 1-10)
 * Generates genuinely scannable QR matrices with zero external API dependencies.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.RoyalQR = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // Version capacity (byte mode, ECC Level M) and RS block geometry
  // Format: [totalCodewords, ecPerBlock, numBlocksGroup1, dataPerBlockG1, numBlocksGroup2, dataPerBlockG2, alignCoords]
  const VERSION_SPECS = {
    1:  [26,  10, 1, 16, 0, 0,  []],
    2:  [44,  16, 1, 28, 0, 0,  [6, 18]],
    3:  [70,  26, 1, 44, 0, 0,  [6, 22]],
    4:  [100, 18, 2, 32, 0, 0,  [6, 26]],
    5:  [134, 24, 2, 43, 0, 0,  [6, 30]],
    6:  [172, 16, 4, 27, 0, 0,  [6, 34]],
    7:  [196, 18, 4, 31, 0, 0,  [6, 22, 38]],
    8:  [242, 22, 2, 38, 2, 39, [6, 24, 42]],
    9:  [292, 22, 3, 36, 2, 37, [6, 26, 46]],
    10: [346, 26, 4, 43, 1, 44, [6, 28, 50]],
  };

  // Galois Field GF(256) lookup tables (primitive poly 0x11D)
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Array(ecLen).fill(0);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res.shift();
      res.push(0);
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      const c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) {
        out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      } else {
        out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
      }
    }
    return out;
  }

  function selectVersion(byteLen) {
    for (let v = 1; v <= 10; v++) {
      const spec = VERSION_SPECS[v];
      const totalDataBytes = spec[2] * spec[3] + spec[4] * spec[5];
      const charCountBits = v <= 9 ? 8 : 16;
      const overheadBits = 4 + charCountBits;
      const maxBytes = Math.floor((totalDataBytes * 8 - overheadBits) / 8);
      if (byteLen <= maxBytes) return v;
    }
    return 10;
  }

  function buildDataCodewords(bytes, version) {
    const spec = VERSION_SPECS[version];
    const totalDataBytes = spec[2] * spec[3] + spec[4] * spec[5];
    const bits = [];
    function pushBits(val, len) {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    }

    // Mode indicator: Byte (0100)
    pushBits(0b0100, 4);
    const countBits = version <= 9 ? 8 : 16;
    const maxLen = Math.floor((totalDataBytes * 8 - 4 - countBits) / 8);
    const trimmed = bytes.slice(0, maxLen);
    pushBits(trimmed.length, countBits);
    for (let i = 0; i < trimmed.length; i++) pushBits(trimmed[i], 8);

    // Terminator
    const capacityBits = totalDataBytes * 8;
    const termLen = Math.min(4, capacityBits - bits.length);
    for (let i = 0; i < termLen; i++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      codewords.push(b);
    }

    const pads = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < totalDataBytes) {
      codewords.push(pads[padIdx % 2]);
      padIdx++;
    }
    return codewords;
  }

  function interleaveBlocks(dataCodewords, version) {
    const [, ecPerBlock, b1, d1, b2, d2] = VERSION_SPECS[version];
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let i = 0; i < b1; i++) {
      const blk = dataCodewords.slice(offset, offset + d1);
      offset += d1;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }
    for (let i = 0; i < b2; i++) {
      const blk = dataCodewords.slice(offset, offset + d2);
      offset += d2;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeRemainder(blk, ecPerBlock));
    }

    const result = [];
    const maxDataLen = Math.max(d1, d2);
    for (let i = 0; i < maxDataLen; i++) {
      for (let b = 0; b < dataBlocks.length; b++) {
        if (i < dataBlocks[b].length) result.push(dataBlocks[b][i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (let b = 0; b < ecBlocks.length; b++) {
        result.push(ecBlocks[b][i]);
      }
    }
    return result;
  }

  function computeFormatBits(maskPattern) {
    // ECC Level M = 00
    const data = (0b00 << 3) | maskPattern;
    let rem = data << 10;
    const poly = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= poly << (i - 10);
    }
    return ((data << 10) | rem) ^ 0b101010000010010;
  }

  function computeVersionBits(version) {
    let rem = version << 12;
    const poly = 0b1111100100101;
    for (let i = 17; i >= 12; i--) {
      if ((rem >> i) & 1) rem ^= poly << (i - 12);
    }
    return (version << 12) | rem;
  }

  function generateMatrix(text) {
    const bytes = utf8Bytes(String(text || 'https://maps.google.com'));
    const version = selectVersion(bytes.length);
    const size = version * 4 + 17;
    const dataCodewords = buildDataCodewords(bytes, version);
    const finalCodewords = interleaveBlocks(dataCodewords, version);

    const modules = Array.from({ length: size }, () => new Array(size).fill(false));
    const isFunc = Array.from({ length: size }, () => new Array(size).fill(false));

    function setFunc(r, c, val) {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        modules[r][c] = val;
        isFunc[r][c] = true;
      }
    }

    function drawFinder(top, left) {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = top + dr;
          const c = left + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
          const dark = dist !== 2 && dist <= 3;
          setFunc(r, c, dark);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const alignCoords = VERSION_SPECS[version][6];
    for (let i = 0; i < alignCoords.length; i++) {
      for (let j = 0; j < alignCoords.length; j++) {
        const cy = alignCoords[i];
        const cx = alignCoords[j];
        if ((i === 0 && j === 0) || (i === 0 && j === alignCoords.length - 1) || (i === alignCoords.length - 1 && j === 0)) {
          continue;
        }
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(cy + dr, cx + dc, dist !== 1);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Reserve format info areas + dark module
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
    }
    for (let i = 0; i < 8; i++) {
      setFunc(8, size - 1 - i, false);
      setFunc(size - 1 - i, 8, false);
    }
    setFunc(size - 8, 8, true);

    // Version info for v >= 7
    if (version >= 7) {
      const vBits = computeVersionBits(version);
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >> i) & 1) === 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    // Place data bits in upward/downward zigzag
    const dataBits = [];
    for (let i = 0; i < finalCodewords.length; i++) {
      for (let bit = 7; bit >= 0; bit--) {
        dataBits.push((finalCodewords[i] >> bit) & 1);
      }
    }

    let bitIdx = 0;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let dx = 0; dx < 2; dx++) {
          const c = right - dx;
          if (!isFunc[r][c]) {
            modules[r][c] = bitIdx < dataBits.length ? dataBits[bitIdx++] === 1 : false;
          }
        }
      }
      upward = !upward;
    }

    // Mask pattern 0: (r + c) % 2 === 0 (clean balanced masking)
    const maskId = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isFunc[r][c] && (r + c) % 2 === 0) {
          modules[r][c] = !modules[r][c];
        }
      }
    }

    // Write format info bits
    const fmt = computeFormatBits(maskId);
    for (let i = 0; i <= 5; i++) modules[8][i] = ((fmt >> i) & 1) === 1;
    modules[8][7] = ((fmt >> 6) & 1) === 1;
    modules[8][8] = ((fmt >> 7) & 1) === 1;
    modules[7][8] = ((fmt >> 8) & 1) === 1;
    for (let i = 9; i < 15; i++) modules[14 - i][8] = ((fmt >> i) & 1) === 1;

    for (let i = 0; i < 8; i++) modules[size - 1 - i][8] = ((fmt >> i) & 1) === 1;
    for (let i = 8; i < 15; i++) modules[8][size - 15 + i] = ((fmt >> i) & 1) === 1;

    return { size, version, modules };
  }

  function renderToCanvas(canvas, text, options) {
    if (!canvas || !canvas.getContext) return null;
    const opts = Object.assign(
      {
        pixelSize: 220,
        quietZone: 3,
        fgColor: '#5A0F1E',
        bgColor: '#FBF3E0',
        finderAccent: '#8B1A2B',
      },
      options || {}
    );
    const qr = generateMatrix(text);
    const totalModules = qr.size + opts.quietZone * 2;
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const dim = opts.pixelSize;

    canvas.width = dim * dpr;
    canvas.height = dim * dpr;
    canvas.style.width = dim + 'px';
    canvas.style.height = dim + 'px';

    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = opts.bgColor;
    ctx.fillRect(0, 0, dim, dim);

    const cell = dim / totalModules;
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (!qr.modules[r][c]) continue;
        const inFinder =
          (r < 7 && c < 7) ||
          (r < 7 && c >= qr.size - 7) ||
          (r >= qr.size - 7 && c < 7);
        ctx.fillStyle = inFinder ? opts.finderAccent : opts.fgColor;
        const x = (c + opts.quietZone) * cell;
        const y = (r + opts.quietZone) * cell;
        ctx.fillRect(Math.floor(x), Math.floor(y), Math.ceil(cell), Math.ceil(cell));
      }
    }
    return qr;
  }

  return {
    generateMatrix,
    renderToCanvas,
  };
});
