import cors from 'cors'
import express, { type NextFunction, type Request, type Response } from 'express'
import { BadRequestError, sendData, sendError } from './http'
import { brandsRouter } from './routes/brands'
import { campaignsRouter } from './routes/campaigns'
import { categoriesRouter } from './routes/categories'
import { productsRouter } from './routes/products'
import { searchRouter } from './routes/search'

const port = Number(process.env.API_PORT ?? 3001)
const app = express()

app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }))

app.get('/api/health', (_req, res) => {
  sendData(res, { status: 'ok' })
})
app.use('/api/categories', categoriesRouter)
app.use('/api/brands', brandsRouter)
app.use('/api/products', productsRouter)
app.use('/api/search', searchRouter)
app.use('/api', campaignsRouter)

app.use((_req, res) => {
  sendError(res, 'NOT_FOUND', 'Böyle bir API ucu yok.')
})

// Express hata yakalayıcıyı dört parametresinden tanır.
app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof BadRequestError) return sendError(res, 'BAD_REQUEST', error.message)
  console.error(error)
  sendError(res, 'INTERNAL_ERROR', 'Sunucuda beklenmeyen bir hata oluştu.')
})

app.listen(port, () => {
  console.log(`API hazır: http://localhost:${port}/api`)
})
