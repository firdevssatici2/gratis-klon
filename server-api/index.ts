import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { sendData, sendError } from './http'
import { catalogRouter } from './routes/catalog'

const port = Number(process.env.API_PORT ?? 3001)
const app = express()

app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }))

app.get('/api/health', (_req, res) => {
  sendData(res, { status: 'ok' })
})
app.use('/api', catalogRouter)

app.use((_req, res) => {
  sendError(res, 'NOT_FOUND', 'Böyle bir API ucu yok.')
})

// Express hata yakalayıcıyı dört parametresinden tanır.
app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(error)
  sendError(res, 'INTERNAL_ERROR', 'Sunucuda beklenmeyen bir hata oluştu.')
})

app.listen(port, () => {
  console.log(`API hazır: http://localhost:${port}/api`)
})
