import {createServer} from 'node:http'
import {fileURLToPath} from 'node:url'
import {readFile} from 'node:fs/promises'
import {extname, join} from 'node:path'

const root = fileURLToPath(new URL('../dist/', import.meta.url))
const port = Number(process.env.PORT || 4387)
const mime = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
}

createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html'
    const type = mime[extname(path)]
    if (!type || !/^[\w./-]+$/.test(path) || path.includes('..') || path.startsWith('/')) throw Error()
    const file = await readFile(join(root, path))
    res.writeHead(200, {'Content-Type':type, 'Content-Length':file.length, 'Cache-Control':'no-store'})
    res.end(file)
  } catch {
    res.writeHead(404)
    res.end('Not found')
  }
}).listen(port, '127.0.0.1', () => console.log('Local: http://127.0.0.1:' + port + '/'))
