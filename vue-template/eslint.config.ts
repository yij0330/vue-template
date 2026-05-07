import { globalIgnores } from 'eslint/config'
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript'
import pluginVue from 'eslint-plugin-vue'
import pluginVitest from '@vitest/eslint-plugin'
import pluginOxlint from 'eslint-plugin-oxlint'
import skipFormatting from 'eslint-config-prettier/flat'

// To allow more languages other than `ts` in `.vue` files, uncomment the following lines:
// Import { configureVueProject } from '@vue/eslint-config-typescript'
// ConfigureVueProject({ scriptLangs: ['ts', 'tsx'] })
// More info at https://github.com/vuejs/eslint-config-typescript/#advanced-setup

export default defineConfigWithVueTs(
  {
    files: ['**/*.{vue,ts,mts,tsx}'],
    name: 'app/files-to-lint',
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  // Vue 基础规则 - 使用推荐的 + strong 级规则
  ...pluginVue.configs['flat/essential'],
  ...pluginVue.configs['flat/strongly-recommended'],

  // TypeScript 严格规则
  vueTsConfigs.strict,

  // 自定义规则覆盖
  {
    files: ['**/*.{vue,ts,mts,tsx}'],
    name: 'app/custom-rules',
    rules: {
      // ===== Vue 组件规则 =====
      // 组件名必须多单词（禁止 Card、Table 等单单词名）
      'vue/multi-word-component-names': 'error',
      // 组件 Props 必须使用类型定义方式（禁止运行时声明）
      'vue/define-props-declaration': ['error', 'type-based'],
      // Emits 必须使用类型定义方式
      'vue/define-emits-declaration': ['error', 'type-based'],
      // <script setup> 中的变量未在模板中使用时报错
      'vue/define-macros-order': [
        'error',
        {
          order: ['defineOptions', 'defineProps', 'defineEmits', 'defineSlots'],
        },
      ],
      // HTML 中的自闭和标签规范
      'vue/html-self-closing': [
        'error',
        {
          html: { void: 'always', normal: 'always', component: 'always' },
          svg: 'always',
          math: 'always',
        },
      ],
      // 模板中禁止复杂表达式
      'vue/no-complex-empty': 'off',
      // 组件 name 属性必须使用 PascalCase
      'vue/component-name-in-template-casing': ['error', 'PascalCase'],

      // ===== TypeScript 规则 =====
      // 禁止显式 any（使用 unknown 替代）
      '@typescript-eslint/no-explicit-any': 'warn',
      // 禁止 @ts-ignore（使用 @ts-expect-error 代替）
      '@typescript-eslint/ban-ts-comment': [
        'error',
        {
          'ts-ignore': 'allow-with-description',
          'ts-expect-error': 'allow-with-description',
        },
      ],
      // 禁止未使用的变量
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
        },
      ],
      // 禁止 require 导入（使用 ESM import）
      '@typescript-eslint/no-require-imports': 'error',
      // 优先使用 interface 而非 type 定义对象类型
      '@typescript-eslint/consistent-type-definitions': ['warn', 'interface'],

      // ===== 通用规则 =====
      // 禁止 console.log（使用 warn 级别，开发时可暂时忽略）
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
      // 禁止 debugger
      'no-debugger': 'error',
      // 禁止空函数
      'no-empty-function': 'error',
      // 禁止多层嵌套三元表达式
      'no-nested-ternary': 'warn',
      // 使用 === 和 !== 代替 == 和 !=
      eqeqeq: ['error', 'always'],
      // 禁止未使用的表达式
      'no-unused-expressions': 'error',
    },
  },

  // Vitest 测试文件规则
  {
    ...pluginVitest.configs.recommended,
    files: ['src/**/__tests__/*'],
    rules: {
      // 测试文件中允许使用非空断言
      '@typescript-eslint/no-non-null-assertion': 'off',
    },
  },

  // Oxlint 配置（作为 ESLint 的补充扫描器）
  ...pluginOxlint.buildFromOxlintConfigFile('.oxlintrc.json'),

  // 关闭与 Prettier 冲突的格式化规则
  skipFormatting,
)
