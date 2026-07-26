import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettier from 'eslint-config-prettier';

export default [
  // 1. Globally ignore build outputs and dependencies
  { ignores: ['dist', 'node_modules', 'coverage'] },

  // 2. Base Configuration for JS & JSX
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest', // Aligns with modern 2026 JS standards
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.es2025,
      },
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: {
        version: '19.2', // Auto-detects React 19.x
      },
    },
    plugins: {
      react: react,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      // --- Core JavaScript Rules ---
      ...js.configs.recommended.rules,

      // --- React & Hooks Rules ---
      ...react.configs.recommended.rules,
      ...react.configs['jsx-runtime'].rules, // Prevents errors about missing "import React"
      ...reactHooks.configs.recommended.rules,

      // --- Vite Fast Refresh Rules ---
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],

      // --- Professional Tweaks ---
      'react/prop-types': 'off', // Often turned off in modern development in favor of JSDoc or TS
      'no-console': ['warn', { allow: ['warn', 'error'] }], // Warns on console.log, allows errors
    },
  },

  // 3. Prettier Overrides (MUST be the last item in the array)
  // This turns off all ESLint rules that conflict with Prettier's formatting.
  prettier,
];
