import { Router } from 'express'
import { brands } from '../data'
import { sendData, sendError } from '../http'

export const brandsRouter = Router()

brandsRouter.get('/', (_req, res) => {
  sendData(res, brands)
})

brandsRouter.get('/:slug', (req, res) => {
  const brand = brands.find(item => item.slug === req.params.slug)
  if (!brand) return sendError(res, 'NOT_FOUND', 'Marka bulunamadı.')
  sendData(res, brand)
})
