import { Router } from 'express'
import type { Brand, Category } from '../../types'
import brandsJson from '../data/brands.json'
import categoriesJson from '../data/categories.json'
import { sendData, sendError } from '../http'

const categories: Category[] = categoriesJson
const brands: Brand[] = brandsJson

export const catalogRouter = Router()

catalogRouter.get('/categories', (_req, res) => {
  sendData(res, categories)
})

catalogRouter.get('/categories/:slug', (req, res) => {
  const category = categories.find(item => item.slug === req.params.slug)
  if (!category) return sendError(res, 'NOT_FOUND', 'Kategori bulunamadı.')
  sendData(res, category)
})

catalogRouter.get('/brands', (_req, res) => {
  sendData(res, brands)
})

catalogRouter.get('/brands/:slug', (req, res) => {
  const brand = brands.find(item => item.slug === req.params.slug)
  if (!brand) return sendError(res, 'NOT_FOUND', 'Marka bulunamadı.')
  sendData(res, brand)
})
