#!/usr/bin/env node
/**
 * Converts the portfolio screenshots (PNG, fictitious data only) into the WebP
 * files the site serves, and writes content/work-assets.json with their sizes.
 *
 *   node scripts/sync-work-assets.mjs --replicas <dir> --drive <dir>
 *
 *   --replicas  folder with the NetSuite screen replicas (payment-release-tower/prints, ...)
 *   --drive     folder with one sub-folder per dashboard project (import-kpis/imagens, ...)
 *
 * Re-run it whenever the source screenshots are regenerated. Only the files
 * listed in MAP are published, so nothing else can leak into public/.
 */
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const arg = (name) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? args[i + 1] : undefined
}
const replicas = arg('replicas')
const drive = arg('drive')
if (!replicas || !drive) {
  console.error('usage: sync-work-assets.mjs --replicas <dir> --drive <dir>')
  process.exit(1)
}

const FULL_WIDTH = 1600
const COVER_WIDTH = 960

/** slug -> { dir, files } ; `files: 'all'` takes every PNG in the folder (max 6). */
const MAP = {
  'payment-release-tower': {
    dir: path.join(replicas, 'payment-release-tower/prints'),
    files: [
      '01-order-release-visao-geral.png',
      '00-antes-planilha-aba1.png',
      '24-lote-auto-preenchido-ate-o-orcamento.png',
      '16-caso2-detalhe-dois-prepagamentos.png',
      '29-caixa-por-localidade.png',
      '34-alertas-pagamento-em-dobro-e-pos-orfas.png',
    ],
  },
  'sale-inventory-availability': {
    dir: path.join(replicas, 'sale-inventory/prints'),
    files: [
      '01-visao-geral.png',
      '13-linha-exemplo-40hc-hou.png',
      '14-drawer-on-hand-unidades.png',
      '18-drawer-committed-demanda.png',
      '23-drawer-inbound-reposicao.png',
      '32-busca-global-abre-o-drawer.png',
    ],
  },
  'rental-inventory-availability': {
    dir: path.join(replicas, 'rental-inventory/prints'),
    files: [
      '01-visao-geral.png',
      '10-linha-exemplo-40hc-phx-e-in-field.png',
      '11-drawer-on-hand-unidades.png',
      '21-drawer-pickups-somente-atrasados.png',
      '23-drawer-alugados-por-cliente.png',
    ],
  },
  'rental-control-tower': {
    dir: path.join(replicas, 'rental-control-tower/prints'),
    files: [
      '01-visao-geral.png',
      '10-capacidade-regional-e-estresse-por-deposito.png',
      '11-aging-de-capital-parado-no-patio.png',
      '12-fila-de-prioridades-operacionais.png',
      '14-ledger-aba-depositos-em-deficit.png',
      '21-drawer-deficit-pedidos-esperando.png',
    ],
  },
  'data-lakehouse': { dir: path.join(drive, 'data-lakehouse/imagens'), files: 'all' },
  'supply-chain-monthly-review': { dir: path.join(drive, 'monthly-review/imagens'), files: 'all' },
  'sales-commission': { dir: path.join(drive, 'sales-commission/imagens'), files: 'all' },
  'import-kpis': { dir: path.join(drive, 'import-kpis/imagens'), files: 'all' },
  'import-follow-up': { dir: path.join(drive, 'import-follow-up/imagens'), files: 'all' },
  'export-kpis-lead-time': { dir: path.join(drive, 'export-kpis/imagens'), files: 'all' },
  'service-level-otif': { dir: path.join(drive, 'service-level/imagens'), files: 'all' },
  'sop-inventory': { dir: path.join(drive, 'sop-inventory/imagens'), files: 'all' },
  'acquisition-cost': { dir: path.join(drive, 'acquisition-cost/imagens'), files: 'all' },
  'order-backlog-revenue-forecast': { dir: path.join(drive, 'order-backlog/imagens'), files: 'all' },
  'available-stock-proposals': { dir: path.join(drive, 'available-stock/imagens'), files: 'all' },
}

const manifest = {}
let bytes = 0

for (const [slug, { dir, files }] of Object.entries(MAP)) {
  const list =
    files === 'all'
      ? (await readdir(dir)).filter((f) => f.endsWith('.png')).sort().slice(0, 6)
      : files
  const out = path.join(root, 'public/shots', slug)
  await rm(out, { recursive: true, force: true })
  await mkdir(out, { recursive: true })
  manifest[slug] = { cover: null, images: [] }

  for (const [i, file] of list.entries()) {
    const name = `${String(i + 1).padStart(2, '0')}.webp`
    const src = sharp(path.join(dir, file))
    const info = await src
      .clone()
      .resize({ width: FULL_WIDTH, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6 })
      .toFile(path.join(out, name))
    bytes += info.size
    manifest[slug].images.push({
      src: `/shots/${slug}/${name}`,
      width: info.width,
      height: info.height,
      source: file,
    })
    if (i === 0) {
      const cover = await src
        .clone()
        .resize({ width: COVER_WIDTH, withoutEnlargement: true })
        .webp({ quality: 78, effort: 6 })
        .toFile(path.join(out, 'cover.webp'))
      bytes += cover.size
      manifest[slug].cover = {
        src: `/shots/${slug}/cover.webp`,
        width: cover.width,
        height: cover.height,
      }
    }
  }
  console.log(`${slug}: ${list.length} images`)
}

await mkdir(path.join(root, 'content'), { recursive: true })
await writeFile(
  path.join(root, 'content/work-assets.json'),
  JSON.stringify(manifest, null, 2) + '\n',
)
console.log(`done: ${(bytes / 1024 / 1024).toFixed(1)} MB in public/shots`)
