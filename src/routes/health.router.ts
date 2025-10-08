import Router from '@koa/router'
import type { Context } from 'koa'

import { healthController } from '@/controllers/health.controller'

const router = new Router({ prefix: '/browse' })

router.get('/health', async (ctx: Context) => await healthController(ctx))

export default router
