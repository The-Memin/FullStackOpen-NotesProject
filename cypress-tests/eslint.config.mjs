// eslint.config.js
import globals from 'globals'
import { defineConfig } from 'eslint/config'
import pluginCypress from 'eslint-plugin-cypress'
import vitestGlobals from 'eslint-plugin-vitest-globals' // opcional

export default defineConfig([
  // Reglas base para JS
  {
    files: ['**/*.{js,mjs,cjs}'],
    languageOptions: {
      globals: {
        ...globals.browser, // browser globals
      },
    },
    rules: {
      // si quieres conservar las reglas recomendadas de vitest-globals
      ...vitestGlobals.configs?.recommended?.rules,
      indent: ['error', 2],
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

  // Override específico para tests de Cypress
  {
    files: ['cypress/**/*.{js,ts}', 'cypress/e2e/**/*.{js,ts}', '**/*.cy.{js,ts}'],
    plugins: { cypress: pluginCypress },
    languageOptions: {
      globals: {
        ...globals.browser,    // mantiene globals de DOM
        ...globals.mocha,      // describe/it/before/after (Cypress usa Mocha)
        cy: 'readonly',
        Cypress: 'readonly',
      },
    },
    rules: {
      // inyecta las reglas recomendadas del plugin de cypress
      ...pluginCypress.configs?.recommended?.rules,
      // aquí puedes desactivar reglas que choquen con tu estilo
      // 'no-console': 0,
    },
  },
])
