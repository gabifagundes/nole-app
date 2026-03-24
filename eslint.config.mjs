import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig([
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        project: true,               // picks up each package's tsconfig.json
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn',
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  globalIgnores([
    '**/.next/**',
    '**/out/**',
    '**/dist/**',
    '**/build/**',
    '**/node_modules/**',
  ]),
])