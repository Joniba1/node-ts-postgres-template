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

			'import/order': [
				'warn',
				{
					groups: [['builtin', 'external'], 'internal', ['parent', 'sibling', 'index']],
					'newlines-between': 'always',
					alphabetize: { order: 'asc', caseInsensitive: true },
					pathGroups: [
						{
							pattern: '@/**',
							group: 'internal',
						},
					],
					pathGroupsExcludedImportTypes: ['builtin', 'external'],
				},
			],
			'import/no-unresolved': 'error',
			'import/no-duplicates': 'warn',

			'no-var': 'error',
			'prefer-const': 'error',
		},
	},
]
