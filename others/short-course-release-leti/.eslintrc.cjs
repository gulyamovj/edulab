module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'plugin:storybook/recommended',
    'plugin:@tanstack/eslint-plugin-router/recommended',
    'prettier',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-refresh', '@typescript-eslint', 'react', 'import', 'unused-imports'],
  rules: {
    // Remove these three rules
    // 'import/no-internal-modules': ['error'],
    // 'unused-imports/no-unused-imports': 'warn',
    // 'unused-imports/no-unused-vars': [...],

    // Keep other rules
    'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
    'no-console': [1, { allow: ['warn', 'error'] }],
    'react/no-unescaped-entities': 'off',
    'react/display-name': 'off',
    'react-hooks/exhaustive-deps': 'off',
    'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],
    '@typescript-eslint/no-unused-vars': 'off',
    '@typescript-eslint/no-non-null-asserted-optional-chain': 'off',
  },
  overrides: [
    {
      files: ['*.ts', '*.tsx'],
      rules: {
        'no-console': [1, { allow: ['warn', 'error'] }],
      },
    },
  ],
}
