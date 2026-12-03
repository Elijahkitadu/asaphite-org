import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const dir = 'public/images'
for (const f of fs.readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(f)) continue
  const p = path.join(dir, f)
  const before = fs.statSync(p).size
  if (before < 250 * 1024) continue
  const img = sharp(p).rotate().resize({ width: 1800, withoutEnlargement: true })
  const buf = /\.png$/i.test(f) ? await img.png({ compressionLevel: 9 }).toBuffer() : await img.jpeg({ quality: 80, mozjpeg: true }).toBuffer()
  if (buf.length < before) {
    fs.writeFileSync(p, buf)
    console.log(f, Math.round(before / 1024) + 'KB ->', Math.round(buf.length / 1024) + 'KB')
  }
}
