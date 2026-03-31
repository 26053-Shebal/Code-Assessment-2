module.exports = {
  root: true,
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  parserOptions: {
    ecmaVersion: 2021,
    sourceType: 'module',
  },
  extends: ['eslint:recommended', 'airbnb-base', 'plugin:import/recommended', 'plugin:prettier/recommended'],
  plugins: ['import', 'jsdoc', 'prettier'],
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.ts', '.tsx'],
      },
    },
  },
  overrides: [
    {
      files: ['*.html'],
      parser: '@html-eslint/parser',
      plugins: ['@html-eslint'],
      extends: ['plugin:@html-eslint/recommended'],
      rules: {
        'prettier/prettier': 'off',
        'spaced-comment': 'off',
        'no-unused-vars': 'off',
        'no-undef': 'off',
        '@html-eslint/id-naming-convention': ['error', 'kebab-case'],
        '@html-eslint/indent': ['error', 2],
        '@html-eslint/element-newline': 'off',
        '@html-eslint/attrs-newline': 'off',
        '@html-eslint/use-baseline': 'warn',
        '@html-eslint/require-closing-tags': 'off',
        '@html-eslint/no-extra-spacing-attrs': [
          'error',
          {
            enforceBeforeSelfClose: true,
            disallowMissing: true,
            disallowTabs: true,
            disallowInAssignment: true,
          },
        ],
      },
    },
  ],
  rules: {
    'id-match': ['error', '^[a-z]+([A-Z][a-z]+)*$'],
    'linebreak-style': 'off',
    semi: ['error', 'always'],
    'prettier/prettier': ['error', { endOfLine: 'auto' }],
    'import/prefer-default-export': 'off',
    'max-len': [
      'warn',
      {
        code: 120,
        ignoreUrls: true,
        ignoreStrings: true,
        ignoreTemplateLiterals: true,
      },
    ],
    'import/extensions': [
      'error',
      'ignorePackages',
      {
        js: 'always',
      },
    ],
  },
};
