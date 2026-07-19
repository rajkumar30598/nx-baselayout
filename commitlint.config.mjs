/**
 * Conventional Commits, extended with the workspace's scopes.
 * e.g. `feat(ui): add Tooltip`, `fix(theme): correct ocean contrast`.
 */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'scope-enum': [
      1,
      'always',
      [
        'web',
        'api',
        'ui',
        'theme',
        'design-tokens',
        'icons',
        'hooks',
        'utils',
        'config',
        'types',
        'constants',
        'storybook',
        'deps',
        'repo',
      ],
    ],
  },
};
