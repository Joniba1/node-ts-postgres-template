import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import prettier from 'eslint-config-prettier'
import importPlugin from 'eslint-plugin-import'
import globals from 'globals'
import path from 'path'

export default [
	{
		files: ['src/*'],
		languageOptions: {
			parser: tsParser,
			globals: {
				...globals.node,
			},
			parserOptions: {
				ecmaVersion: 'latest',
				sourceType: 'module',
				project: path.resolve('./tsconfig.json'),
			},
		},
		plugins: {
			'@typescript-eslint': tsPlugin,
			import: importPlugin,
		},
		rules: {
			'@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
			'@typescript-eslint/no-floating-promises': 'error',
			'@typescript-eslint/consistent-type-imports': ['warn', { prefer: 'type-imports' }],
			'padding-line-between-statements': [
				'warn',
				{ blankLine: 'always', prev: 'import', next: '*' },
				{ blankLine: 'any', prev: 'import', next: 'import' },
				{ blankLine: 'always', prev: '*', next: 'return' },
				{ blankLine: 'always', prev: ['block', 'block-like'], next: '*' },
			],
			'import/no-unresolved': 'error',
			'import/no-duplicates': 'warn',

			'no-var': 'error',
			'prefer-const': 'error',
		},
	},
]
