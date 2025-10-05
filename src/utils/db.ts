import knex from 'knex'

import config from '@/database/knexfile'

const database = knex(config.development)

export const testConnection = async () => {
	try {
		await database.raw('SELECT 1+1 AS result')
		console.log('✅ Connected to PostgreSQL successfully!')
	} catch (err) {
		console.error('❌ Connection failed:', err)
		process.exit(1)
	}
}
