// Regenerates Morrow's install icons with only Node.js built-ins.
const fs = require('node:fs');
const zlib = require('node:zlib');

function crc32(buf) {
  let c = 0xffffffff;
  for (const byte of buf) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
  }
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const name = Buffer.from(type);
  const body = Buffer.concat([name, data]);
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function makeIcon(size) {
  const scale = size / 512;
  const shapes = [
    { type: 'circle', x: 256, y: 179, r: 43, color: '#e5b675' },
    { type: 'poly', pts: [[130,276],[166,258],[207,269],[256,298],[305,269],[346,258],[382,276],[382,365],[345,350],[305,352],[256,378],[207,352],[167,350],[130,365],[130,276]], color: '#f6f7f2', width: 17 },
    { type: 'poly', pts: [[130,314],[167,301],[207,303],[256,328],[305,303],[345,301],[382,314]], color: '#f6f7f2', width: 12 },
    { type: 'line', pts: [[256,298],[256,378]], color: '#f6f7f2', width: 13 },
    { type: 'line', pts: [[190,216],[322,216]], color: '#f6f7f2', width: 9 }
  ];
  const rgb = color => color.slice(1).match(/../g).map(x => parseInt(x, 16));
  const bg = rgb('#398b79');
  const pixels = Buffer.alloc(size * size * 4);
  const sample = (x, y) => {
    const X = (x + .5) / scale, Y = (y + .5) / scale;
    for (const s of shapes) {
      let hit = false;
      if (s.type === 'circle') hit = Math.hypot(X - s.x, Y - s.y) <= s.r;
      else {
        for (let i = 1; i < s.pts.length; i++) {
          const [ax, ay] = s.pts[i - 1], [bx, by] = s.pts[i];
          const dx = bx - ax, dy = by - ay;
          const t = Math.max(0, Math.min(1, ((X - ax) * dx + (Y - ay) * dy) / (dx * dx + dy * dy)));
          if (Math.hypot(X - (ax + t * dx), Y - (ay + t * dy)) <= s.width / 2) { hit = true; break; }
        }
      }
      if (hit) return rgb(s.color);
    }
    return bg;
  };
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    const row = y * (size * 4 + 1); raw[row] = 0;
    for (let x = 0; x < size; x++) {
      const [r, g, b] = sample(x, y), i = row + 1 + x * 4;
      raw[i] = r; raw[i + 1] = g; raw[i + 2] = b; raw[i + 3] = 255;
    }
  }
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0); header.writeUInt32BE(size, 4);
  header[8] = 8; header[9] = 6;
  return Buffer.concat([
    Buffer.from([137,80,78,71,13,10,26,10]),
    chunk('IHDR', header), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))
  ]);
}

for (const size of [48, 192, 512]) fs.writeFileSync(`icon-${size}.png`, makeIcon(size));

// Windows desktop shortcuts commonly use a .ico favicon. PNG-backed ICO is
// supported by modern Windows and keeps this generation dependency-free.
const png = makeIcon(48);
const header = Buffer.alloc(6); header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(1, 4);
const entry = Buffer.alloc(16); entry[0] = 48; entry[1] = 48; entry[2] = 0; entry[3] = 0;
entry.writeUInt16LE(1, 4); entry.writeUInt16LE(32, 6); entry.writeUInt32LE(png.length, 8); entry.writeUInt32LE(22, 12);
fs.writeFileSync('favicon.ico', Buffer.concat([header, entry, png]));
console.log('Generated Morrow desktop and install icons (ICO, 48×48, 192×192, and 512×512).');
