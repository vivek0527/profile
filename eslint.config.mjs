import parser from '@typescript-eslint/parser'
export default [{files:['app/**/*.{tsx,ts}'],languageOptions:{parser,parserOptions:{ecmaFeatures:{jsx:true}}},rules:{'no-debugger':'error','no-dupe-keys':'error','no-constant-condition':'error','no-unreachable':'error','no-empty':'error'}}]
