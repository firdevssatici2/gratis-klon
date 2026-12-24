import { Router } from 'express'
import { categories } from '../data'
import { sendData, sendError } from '../http'

export const categoriesRouter = Router()

categoriesRouter.get('/', (_req, res) => {
  sendData(res, categories)
})

categoriesRouter.get('/:slug', (req, res) => {
  const category = categories.find(item => item.slug === req.params.slug)
  if (!category) return sendError(res, 'NOT_FOUND', 'Kategori bulunamadı.')
  sendData(res, category)
})
