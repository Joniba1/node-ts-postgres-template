import cors from '@koa/cors'
import Router from '@koa/router'
import dotenv from 'dotenv'
import http from 'http'
import Koa from 'koa'
import bodyParser from 'koa-bodyparser'
import koaHelmet from 'koa-helmet'

import { errorLoggerMiddleware, loggerMiddleware } from '@/middlewares/logger.middlware'

import { testConnection } from './utils/db'

dotenv.config()

const app = new Koa()
const router = new Router()
const server = http.createServer(app.callback())

app.use(errorLoggerMiddleware)
app.use(loggerMiddleware)

app.use(koaHelmet())
app.use(cors())
app.use(bodyParser())

await testConnection()

router.get('/', async (ctx) => {
	ctx.body = { message: 'Connection Established' }
})

app.use(router.routes()).use(router.allowedMethods())

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
	console.log(`🚀 Server running on http://localhost:${PORT}`)
})
