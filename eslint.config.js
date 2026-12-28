import js from '@eslint/js'
import { defineConfig } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import prettierPlugin from 'eslint-plugin-prettier'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  {
    ignores: ['dist/**', 'node_modules/**', 'src/schema/openapi.d.ts', '.agents/**', '.claude/**'],
  },
  { files: ['**/*.{js,mjs,cjs,ts}'], plugins: { js }, extends: ['js/recommended'] },
  { files: ['**/*.{js,mjs,cjs,ts}'], languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  tseslint.configs.recommended,
  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    plugins: {
      'simple-import-sort': simpleImportSort,
      prettier: prettierPlugin,
    },
    rules: {
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      'prettier/prettier': 'error',
    },
  },
  {
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['**/tests/**', '../tests/**', '../../tests/**', '../../../tests/**'],
              message: 'Production source files must not import from tests/.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/core/**/*.ts'],
    rules: {
      'no-restricted-globals': ['error', { name: 'fetch', message: 'Core layer must not call global fetch directly.' }],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../adapters/**',
                '../adapters',
                '../schema/**',
                '../schema',
                '../client*',
                '../../tests/**',
                '**/tests/**',
              ],
              message: 'Core layer must remain pure and cannot depend on outer layers.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/adapters/resources/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../http/**',
                '../http',
                '../auth/**',
                '../auth',
                '../../client*',
                '../../../tests/**',
                '**/tests/**',
              ],
              message: 'Resource adapters may depend only on core/ and schema/.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/adapters/auth/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: [
                '../http/**',
                '../http',
                '../resources/**',
                '../resources',
                '../../client*',
                '../../../tests/**',
                '**/tests/**',
              ],
              message: 'Auth adapters may depend only on core/.',
            },
          ],
        },
      ],
    },
  },
  eslintConfigPrettier,
])
