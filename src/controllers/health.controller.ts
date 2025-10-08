import type { Context } from 'koa'

export const healthController = async (ctx: Context) => {
	const response: HealthResponse = { status: 'ok' }
	ctx.body = response
}
