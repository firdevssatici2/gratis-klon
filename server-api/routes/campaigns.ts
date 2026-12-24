import { Router } from 'express'
import { banners, campaigns } from '../data'
import { sendData, sendError } from '../http'
import { listProducts, parseQuery } from '../products'

export const campaignsRouter = Router()

campaignsRouter.get('/campaigns', (_req, res) => {
  sendData(res, campaigns)
})

campaignsRouter.get('/campaigns/:slug', (req, res) => {
  const campaign = campaigns.find(item => item.slug === req.params.slug)
  if (!campaign) return sendError(res, 'NOT_FOUND', 'Kampanya bulunamadı.')
  sendData(res, campaign)
})

campaignsRouter.get('/campaigns/:slug/products', (req, res) => {
  const campaign = campaigns.find(item => item.slug === req.params.slug)
  if (!campaign) return sendError(res, 'NOT_FOUND', 'Kampanya bulunamadı.')
  const { sort, page, pageSize } = parseQuery(req)
  sendData(res, listProducts({ category: campaign.category, brand: campaign.brand, sort, page, pageSize }))
})

campaignsRouter.get('/banners', (_req, res) => {
  sendData(res, banners)
})
