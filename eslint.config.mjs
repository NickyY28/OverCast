import ts from 'typescript-eslint';
export default ts.config(
  { ignores: ['**/.next/**', '**/dist/**', '**/next-env.d.ts'] },
  ...ts.configs.recommended,
);
