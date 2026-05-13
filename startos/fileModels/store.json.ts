import { z, FileHelper } from '@start9labs/start-sdk'
import { sdk } from '../sdk'
import {
  defaultCtxSize,
  defaultModelPath,
  defaultNPredict,
  defaultThreads,
} from '../utils'

const shape = z.object({
  modelPath: z.string().catch(defaultModelPath),
  ctxSize: z.number().int().min(512).max(32768).catch(defaultCtxSize),
  threads: z.number().int().min(1).max(64).catch(defaultThreads),
  nPredict: z.number().int().min(1).max(32768).catch(defaultNPredict),
})

export const storeJson = FileHelper.json(
  {
    base: sdk.volumes.main,
    subpath: '/store.json',
  },
  shape,
)
