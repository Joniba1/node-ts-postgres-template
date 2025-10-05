import knex from 'knex'

import config from '@/database/knexfile'

import { exampleRepo } from './example.repo'

export { exampleRepo }

const database = knex(config.development)

export default database
