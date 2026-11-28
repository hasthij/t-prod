// Minimal store-only ZIP writer (no dependencies, works offline). Usage:
//   const z = new ZipWriter(); z.add('Sub/Topic/a.pdf', uint8Array); const blob = z.blob();
const ZipWriter = (() => {
  const T = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  const enc = new TextEncoder();
  return class {
    constructor() { this.parts = []; this.central = []; this.offset = 0; this.count = 0; }
    add(name, data) {
      const nm = enc.encode(name), d = data instanceof Uint8Array ? data : enc.encode(String(data)), crc = crc32(d);
      const h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
      h.setUint32(14, crc, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, nm.length, true);
      const c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
      c.setUint32(16, crc, true); c.setUint32(20, d.length, true); c.setUint32(24, d.length, true); c.setUint16(28, nm.length, true);
      c.setUint32(42, this.offset, true);
      this.parts.push(h.buffer, nm, d); this.central.push(c.buffer, nm);
      this.offset += 30 + nm.length + d.length; this.count++;
    }
    blob() {
      const size = this.central.reduce((a, p) => a + (p.byteLength ?? p.length), 0);
      const e = new DataView(new ArrayBuffer(22));
      e.setUint32(0, 0x06054b50, true); e.setUint16(8, this.count, true); e.setUint16(10, this.count, true);
      e.setUint32(12, size, true); e.setUint32(16, this.offset, true);
      return new Blob([...this.parts, ...this.central, e.buffer], {type: 'application/zip'});
    }
  };
})();
if (typeof module !== 'undefined') module.exports = ZipWriter;
