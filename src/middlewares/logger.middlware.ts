import chalk from 'chalk'
import type { Context, Next } from 'koa'
import moment from 'moment'

const formatTimestamp = () => chalk.gray(moment().format('YYYY-MM-DD HH:mm:ss'))

const formatIpPort = (ctx: Context) => chalk.dim(`${ctx.ip}:${ctx.socket.remotePort ?? '-'}`)

const formatStatus = (statusCode: number) =>
	statusCode >= 500 ? chalk.red(statusCode) : statusCode >= 400 ? chalk.yellow(statusCode) : chalk.green(statusCode)

const formatMethod = (method: string) => chalk.whiteBright(method)
const formatUrl = (url: string) => chalk.whiteBright(url)

const formatLogLine = (level: string, ctx: Context, statusCode: number, ms?: number) => {
	const timestamp = formatTimestamp()
	const coloredLevel = level === 'ERROR' ? chalk.red(level) : chalk.green(level)
	const method = formatMethod(ctx.method)
	const url = formatUrl(ctx.url)
	const status = formatStatus(statusCode)
	const ipPort = formatIpPort(ctx)
	const timeStr = ms !== undefined ? ` - ${ms}ms` : ''

	return `${timestamp} ${coloredLevel} | "${method} ${url}" ${status} ${ipPort}${timeStr}`
}

const loggerMiddleware = async (ctx: Context, next: Next) => {
	const start = Date.now()
	await next()
	const ms = Date.now() - start
	const statusCode = ctx.status
	console.log(formatLogLine('INFO', ctx, statusCode, ms))
}

const errorLoggerMiddleware = async (ctx: Context, next: Next) => {
	try {
		await next()
	} catch (err) {
		const error = err as Error & { status?: number; code?: string; constraint?: string; detail?: string }

		const status = error.status ? error.status : ctx.status || 500
		const message = error.message || 'Internal Server Error'
		const detail = error.detail || null

		ctx.status = status
		ctx.body = detail ? { error: message, detail } : { error: message }

		console.error(formatLogLine('ERROR', ctx, status))
		console.error(chalk.red(error.stack ?? error.message))
	}
}

class HttpError extends Error {
	status: number
	code: string

	constructor(message: string, status = 500, code = 'INTERNAL_SERVER_ERROR') {
		super(message)
		this.status = status
		this.code = code
		this.name = this.constructor.name
		Error.captureStackTrace(this, this.constructor)
	}
}

export { errorLoggerMiddleware, HttpError, loggerMiddleware }
