import js from '@eslint/js'
import stylistic from '@stylistic/eslint-plugin'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import tsParser from '@typescript-eslint/parser'
import sonarjs from 'eslint-plugin-sonarjs'
import tailwindcss from 'eslint-plugin-tailwindcss'
import vue from 'eslint-plugin-vue'
import vueAccessibility from 'eslint-plugin-vuejs-accessibility'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const directory = dirname(fileURLToPath(import.meta.url))
const customized = stylistic.configs.customize({
  indent: 2,
  quotes: 'single',
  semi: false,
})
const sonarRules = sonarjs.configs['recommended-legacy'].rules
const tsRules = tsPlugin.configs.recommended.rules
const vueRules = vue.configs['flat/recommended'].flatMap(config => Object.entries(config.rules ?? []))
const vueA11yRules = vueAccessibility.configs['flat/recommended'].flatMap(config => Object.entries(config.rules ?? []))
const vueRecommendedRules = Object.fromEntries(vueRules)
const vueAccessibilityRules = Object.fromEntries(vueA11yRules)
const tailwindRules = tailwindcss.configs.recommended.rules

const baseRules = {
  ...sonarRules,
  ...customized.rules,
  'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
  'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
  'no-unused-vars': 'off',
  'no-undef': 'off',
  'sonarjs/no-duplicate-string': 'off',
  'sonarjs/cognitive-complexity': 'off',
}

const ignores = {
  ignores: [
    '**/.nuxt/**',
    '**/.output/**',
    '**/node_modules/**',
    '**/dist/**',
    '**/dist-web/**',
    '**/dist-desktop/**',
    '**/dist-electron/**',
    '**/dist-mobile/**',
    '**/dist-cordova/**',
    '**/*.md',
    'public/**',
  ],
}

const vueFlatConfigs = [
  ...vue.configs['flat/recommended'].map(config => ({
    ...config,
    files: config.files ?? ['**/*.vue'],
  })),
  ...vueAccessibility.configs['flat/recommended'].map(config => ({
    ...config,
    files: config.files ?? ['**/*.vue'],
  })),
]

export default [
  ignores,
  {
    files: ['**/*.{js,cjs,mjs}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    plugins: {
      '@stylistic': stylistic,
      sonarjs,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...baseRules,
    },
  },
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        tsconfigRootDir: directory,
      },
    },
    plugins: {
      '@stylistic': stylistic,
      '@typescript-eslint': tsPlugin,
      sonarjs,
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tsRules,
      ...baseRules,
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
    },
  },
  ...vueFlatConfigs,
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tsParser,
        ecmaVersion: 'latest',
        sourceType: 'module',
        tsconfigRootDir: directory,
      },
    },
    plugins: {
      '@stylistic': stylistic,
      '@typescript-eslint': tsPlugin,
      sonarjs,
      tailwindcss,
      vue,
      'vuejs-accessibility': vueAccessibility,
    },
    settings: {
      tailwindcss: {
        cssConfigPath: `${directory}/layers/localzet/assets/css/main.css`,
      },
    },
    rules: {
      ...js.configs.recommended.rules,
      ...tsRules,
      ...vueRecommendedRules,
      ...vueAccessibilityRules,
      ...tailwindRules,
      ...baseRules,
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': 'off',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      'vue/multi-word-component-names': 'off',
      'vue/define-macros-order': 'error',
      'vue/max-attributes-per-line': [
        'error',
        {
          singleline: {
            max: 2,
          },
          multiline: {
            max: 1,
          },
        },
      ],
      'vuejs-accessibility/form-control-has-label': 'off',
      'vuejs-accessibility/label-has-for': 'off',
      'vuejs-accessibility/anchor-has-content': 'off',
      'vuejs-accessibility/click-events-have-key-events': 'off',
      'tailwindcss/no-custom-classname': 'off',
      'tailwindcss/classnames-order': 'error',
    },
  },
]
