import { Router } from 'express'
import type { SearchSuggestions } from '../../types'
import { brands, categories } from '../data'
import { BadRequestError, sendData } from '../http'
import { filterProducts, listProducts, normalize, parseQuery } from '../products'

export const searchRouter = Router()

searchRouter.get('/', (req, res) => {
  const query = parseQuery(req)
  if (!query.q?.trim()) throw new BadRequestError('Arama metni "q" gerekli.')
  sendData(res, listProducts(query))
})

searchRouter.get('/suggestions', (req, res) => {
  const { q = '' } = parseQuery(req)
  const term = normalize(q.trim())
  const empty: SearchSuggestions = { products: [], categories: [], brands: [] }
  if (term.length < 2) return sendData(res, empty)

  const suggestions: SearchSuggestions = {
    products: filterProducts({ q }).slice(0, 5).map(({ id, slug, name, images }) => ({ id, slug, name, images })),
    categories: categories.filter(item => normalize(item.name).includes(term)).slice(0, 4),
    brands: brands.filter(item => normalize(item.name).includes(term)).slice(0, 4),
  }
  sendData(res, suggestions)
})
