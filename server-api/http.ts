import type { Response } from 'express'
import type { ApiError, ApiResponse } from '../types'

const STATUS: Record<ApiError['code'], number> = {
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
}

export function sendData<T>(res: Response, data: T): void {
  const body: ApiResponse<T> = { success: true, data }
  res.json(body)
}

export function sendError(res: Response, code: ApiError['code'], message: string): void {
  const body: ApiResponse<never> = { success: false, error: { code, message } }
  res.status(STATUS[code]).json(body)
}

/** İstemcinin gönderdiği parametre hatalıysa fırlatılır; 400 yanıtına çevrilir. */
export class BadRequestError extends Error {}
