/**
 * Tarayıcıda "Web sayfası, tamamı" olarak kaydedilen sayfalardaki ürün görsellerini
 * ayıklar, WebP'ye çevirir ve listesini çıkarır. İnternete istek atmaz.
 *
 * Girdi:  gorseller/<kategori-slug>/*.html ve yanındaki kaynak klasörü
 * Çıktı:  public/images/products/<kategori-slug>/NNN.webp ve manifest.json
 */
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import sharp from 'sharp'

interface ImportedImage {
  src: string
  alt: string
}

const INPUT = 'gorseller'
const OUTPUT = 'public/images/products'
const MIN_SIDE = 150
/** Afiş ve şeritleri eler: ürün görselleri kareye yakındır. */
const MAX_RATIO = 1.6
/** Ürün olmayan görseller: açıklaması adres olanlar, katalog kapağı ve ETBİS rozeti. */
const NOT_PRODUCT = /^https?:|Kataloğu$|^ETBİS$/

function decodeHtml(value: string): string {
  return value
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#(?:39|x27);/g, '\'')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
}

function attribute(tag: string, name: string): string {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'))
  return decodeHtml(match?.[1] ?? match?.[2] ?? '').trim()
}

function localPath(folder: string, src: string): string | null {
  if (!src || /^(?:[a-z]+:|\/)/i.test(src)) return null
  const clean = src.replace(/[?#].*$/, '')
  try {
    return join(folder, decodeURIComponent(clean))
  }
  catch {
    return join(folder, clean)
  }
}

async function importCategory(slug: string): Promise<ImportedImage[]> {
  const folder = join(INPUT, slug)
  const target = join(OUTPUT, slug)
  const pages = (await readdir(folder)).filter(name => /\.html?$/i.test(name)).sort()
  const seen = new Set<string>()
  const images: ImportedImage[] = []

  // Betiğin önceki çıktısı; her çalıştırmada baştan üretilir.
  await rm(target, { recursive: true, force: true })
  await mkdir(target, { recursive: true })

  for (const page of pages) {
    const html = await readFile(join(folder, page), 'utf8')
    for (const [tag] of html.matchAll(/<img\b(?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
      const alt = attribute(tag, 'alt')
      const path = localPath(folder, attribute(tag, 'src'))
      if (!alt || NOT_PRODUCT.test(alt) || !path || !existsSync(path)) continue

      const source = await readFile(path)
      const hash = createHash('sha1').update(source).digest('hex')
      if (seen.has(hash)) continue
      seen.add(hash)

      try {
        const { width = 0, height = 0, format } = await sharp(source).metadata()
        const ratio = Math.max(width, height) / Math.min(width, height)
        if (format === 'svg' || Math.min(width, height) < MIN_SIDE || ratio > MAX_RATIO) continue

        const file = `${String(images.length + 1).padStart(3, '0')}.webp`
        await sharp(source)
          .resize({ width: 800, height: 800, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 82 })
          .toFile(join(target, file))
        images.push({ src: `/images/products/${slug}/${file}`, alt })
      }
      catch (error) {
        console.warn(`Atlandı: ${path} (${error instanceof Error ? error.message : String(error)})`)
      }
    }
  }
  return images
}

if (!existsSync(INPUT)) {
  console.error(`"${INPUT}" klasörü yok. Kullanım: docs/gorseller.md`)
  process.exit(1)
}

const slugs = (await readdir(INPUT, { withFileTypes: true })).filter(entry => entry.isDirectory() && !entry.name.endsWith('_files')).map(entry => entry.name)
const manifest: Record<string, ImportedImage[]> = {}
for (const slug of slugs) {
  manifest[slug] = await importCategory(slug)
  console.log(`${slug}: ${manifest[slug].length} görsel`)
}

await mkdir(OUTPUT, { recursive: true })
await writeFile(join(OUTPUT, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`)
console.log(`Toplam: ${Object.values(manifest).flat().length} görsel`)
