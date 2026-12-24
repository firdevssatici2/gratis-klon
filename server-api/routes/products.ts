import { Router } from 'express'
import { products } from '../data'
import { sendData, sendError } from '../http'
import { getFacets, listProducts, parseQuery, similarProducts, toDetail } from '../products'

export const productsRouter = Router()

productsRouter.get('/', (req, res) => {
  sendData(res, listProducts(parseQuery(req)))
})

// "/:slug" ucundan önce gelmeli; yoksa "facets" bir ürün adresi sanılır.
productsRouter.get('/facets', (req, res) => {
  sendData(res, getFacets(parseQuery(req)))
})

productsRouter.get('/:slug', (req, res) => {
  const product = products.find(item => item.slug === req.params.slug)
  if (!product) return sendError(res, 'NOT_FOUND', 'Ürün bulunamadı.')
  sendData(res, toDetail(product))
})

productsRouter.get('/:slug/similar', (req, res) => {
  const product = products.find(item => item.slug === req.params.slug)
  if (!product) return sendError(res, 'NOT_FOUND', 'Ürün bulunamadı.')
  sendData(res, similarProducts(product, 12))
})
