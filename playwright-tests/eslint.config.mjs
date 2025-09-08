// eslint.config.js
import globals from 'globals'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  {
    // Solo aplica a tus tests de Playwright
    files: ['tests/**/*.{js,ts}', 'e2e/**/*.{js,ts}'],
    languageOptions: {
      globals: {
        ...globals.node, // acceso a Node.js
        ...globals.browser, // por si usas page.locator() con window, document
        test: 'readonly',
        expect: 'readonly',
      },
    },
    rules: {
      indent: ['error', 4],
      'linebreak-style': ['error', 'unix'],
      quotes: ['error', 'single'],
      semi: ['error', 'never'],
      eqeqeq: 'error',
      'no-trailing-spaces': 'error',
      'object-curly-spacing': ['error', 'always'],
      'arrow-spacing': ['error', { before: true, after: true }],
      'no-console': 0,
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 0,
      'no-unused-vars': 0,
    },
  },
])