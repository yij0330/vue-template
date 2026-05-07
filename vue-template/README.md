# vue-template

> 基于 Vue 3 + Element Plus + TypeScript 的企业级前端模板

---

## 目录

- [快速开始](#快速开始)
- [项目架构与目录规范](#1-项目架构与目录规范)
- [命名规范](#2-命名规范)
- [Vue 组件规范](#3-vue-组件规范)
- [TypeScript 规范](#4-typescript-规范)
- [通用规范](#5-通用-javascripttypescript-规范)
- [样式规范](#6-样式规范)
- [Git 提交规范](#7-git-提交规范)
- [ESLint & Oxlint 规则总览](#8-eslint--oxlint-规则总览)

---

## 快速开始

### 推荐 IDE 设置

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)（禁用 Vetur）。

### 推荐浏览器设置

- Chromium 内核浏览器（Chrome、Edge、Brave 等）：
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [在 Chrome DevTools 中开启自定义对象格式化](http://bit.ly/object-formatters)
- Firefox：
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [在 Firefox DevTools 中开启自定义对象格式化](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

### `.vue` 导入的 TypeScript 支持

TypeScript 默认无法处理 `.vue` 文件的类型信息，因此我们使用 `vue-tsc` 替代 `tsc` 进行类型检查。在编辑器中，需要 [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) 让 TypeScript 语言服务识别 `.vue` 类型。

### 配置参考

参见 [Vite 配置参考](https://vite.dev/config/)。

### 安装依赖

```sh
pnpm install
```

### 开发环境（热重载）

```sh
pnpm dev
```

### 生产构建

```sh
pnpm build
```

### 运行单元测试（Vitest）

```sh
pnpm test:unit
```

### 代码检查与格式化

```sh
pnpm lint                     # ESLint + Oxlint 同时运行
pnpm lint:eslint              # 仅 ESLint
pnpm lint:oxlint              # 仅 Oxlint（性能扫描）
pnpm lint:oxlint:check        # Oxlint 只报告不修复
pnpm format                   # Prettier 格式化
pnpm type-check               # TypeScript 类型检查
```

---

## 1. 项目架构与目录规范

### 1.1 目录结构

```
vue-template/
├── config/                     # Vite 构建配置
│   ├── vite.config.common.ts   # 共用配置
│   ├── vite.config.dev.ts      # 开发环境配置
│   └── vite.config.pro.ts      # 生产环境配置
├── public/                     # 公共静态资源（不经过 vite 处理）
├── src/
│   ├── __tests__/              # 单元测试
│   ├── assets/                 # 静态资源（图片、字体等）
│   ├── components/             # 公共组件
│   ├── router/                 # 路由配置
│   ├── stores/                 # Pinia 状态管理
│   ├── style/                  # 全局样式
│   ├── utils/                  # 工具函数
│   ├── App.vue                 # 根组件
│   └── main.ts                 # 应用入口
├── .oxlintrc.json              # Oxlint 规则（性能扫描）
├── eslint.config.ts            # ESLint 规则（主代码检查）
└── package.json                # 依赖管理
```

### 1.2 目录职责

| 目录              | 用途         | 开发者注意事项                         |
| ----------------- | ------------ | -------------------------------------- |
| `src/components/` | 公共业务组件 | 每个组件独立目录，含 `.vue` + 类型文件 |
| `src/router/`     | 路由配置     | 按模块拆分路由文件                     |
| `src/stores/`     | 状态管理     | 按业务模块拆分 store 文件              |
| `src/utils/`      | 工具函数     | 纯函数，无副作用                       |
| `src/styles/`     | 全局样式     | 变量、混入、全局覆盖                   |
| `config/`         | 构建配置     | 只在项目根级修改                       |

### 1.3 路径别名（已在 vite.config 中注册）

```typescript
'@'         → src/
'@api'      → src/api/
'@view'     → src/views/
'@comp'     → src/components/
'@route'    → src/routes/
'@store'    → src/store/
'@util'     → src/util/
'@style'    → src/style/
'@layout'   → src/layout/
'@assets'   → src/assets/
```

> **规则**: 所有 `src` 内引用**必须使用别名路径**，禁止使用相对路径 `../../`。

---

## 2. 命名规范

### 2.1 文件/目录命名

| 类型           | 规范       | 示例                 |
| -------------- | ---------- | -------------------- |
| Vue 组件文件   | PascalCase | `UserCard.vue`       |
| TS/JS 工具文件 | kebab-case | `format-date.ts`     |
| 目录名         | kebab-case | `user-profile/`      |
| 配置文件       | kebab-case | `vite.config.dev.ts` |
| 类型定义文件   | kebab-case | `user.types.ts`      |

### 2.2 代码命名

| 类型        | 规范                 | 示例                                  |
| ----------- | -------------------- | ------------------------------------- |
| 组件名      | PascalCase（多单词） | `UserProfile`（禁止 `Card` 等单单词） |
| 变量/函数   | camelCase            | `formatDate()`                        |
| 常量        | UPPER_SNAKE_CASE     | `MAX_RETRY_COUNT`                     |
| 类型/接口   | PascalCase           | `UserInfo`                            |
| Pinia Store | use + PascalCase     | `useUserStore`                        |
| 事件回调    | on + 事件名          | `onSubmit`, `onClose`                 |
| Props 定义  | PascalCase（类型）   | `defineProps<UserProps>()`            |

---

## 3. Vue 组件规范

### 3.1 组件结构（`<script setup>` 优先）

```vue
<script setup lang="ts">
// 1. 宏命令（固定顺序）
defineOptions({ name: 'ComponentName' })
defineProps<ComponentProps>()
defineEmits<ComponentEmits>()
defineSlots<ComponentSlots>()

// 2. 局部状态 ref/reactive

// 3. 计算属性

// 4. 生命周期钩子

// 5. 方法/事件处理
</script>

<template>
  <!-- 模板内容 -->
</template>

<style scoped lang="scss">
/* 作用域样式 */
</style>
```

### 3.2 强制性规则（ESLint 已启用约束）

| 规则                                    | 级别  | 说明                        |
| --------------------------------------- | ----- | --------------------------- |
| `vue/multi-word-component-names`        | error | 禁止单单词组件名            |
| `vue/define-props-declaration`          | error | 必须类型推断 props          |
| `vue/define-emits-declaration`          | error | 必须类型推断 emits          |
| `vue/define-macros-order`               | error | 宏命令固定顺序              |
| `vue/html-self-closing`                 | error | HTML 标签必须自闭和         |
| `vue/component-name-in-template-casing` | error | 模板中组件名必须 PascalCase |

### 3.3 组件设计原则

- **单一职责**：每个组件只做一件事
- **Props 向下，事件向上**：禁止通过 props 传递回调函数
- **状态提升**：共享状态提升至父组件或 Pinia Store
- **避免依赖注入滥用**：`provide/inject` 只用于跨多层级传递且不宜用 props 的场景

---

## 4. TypeScript 规范

### 4.1 严格模式

项目已启用 `vueTsConfigs.strict`（继承自 `@vue/tsconfig/tsconfig.dom.json`），包含：

```json
{
  "strict": true,
  "noUncheckedIndexedAccess": true // 数组/对象索引访问会返回 | undefined
}
```

### 4.2 类型定义规则

```typescript
// ✅ 正确：interface 定义对象类型
interface UserInfo {
  id: number
  name: string
}

// ❌ 禁止：type 定义对象类型（除非需要联合类型）
type UserInfo = { id: number; name: string } // ESLint: consistent-type-definitions

// ✅ 正确：type 用于联合/交叉类型
type Status = 'active' | 'inactive' | 'pending'

// ✅ 正确：使用类型推断定义 props
defineProps<{
  user: UserInfo
  visible?: boolean
}>()

// ❌ 禁止：运行时 props 声明
defineProps({ user: { type: Object, required: true } })
```

### 4.3 重要约束

```typescript
// ❌ 禁止：显式 any
const data: any = fetchData() // ESLint: no-explicit-any (warn)
// ✅ 正确：使用 unknown
const data: unknown = fetchData()

// ❌ 禁止：@ts-ignore
// @ts-ignore  // ESLint: ban-ts-comment
// ✅ 正确：@ts-expect-error 并附带说明
// @ts-expect-error: 临时绕过类型问题，TODO: #x 修复

// ❌ 禁止：require 导入
const lodash = require('lodash') // ESLint: no-require-imports
// ✅ 正确：ESM import
import lodash from 'lodash'

// ❌ 禁止：未使用的变量
const unusedVar = 'value'
// ✅ 正确：以 _ 开头表示有意未使用
const _unusedVar = 'value'
```

### 4.4 常见场景类型规范

| 场景         | 规范                       | 说明              |
| ------------ | -------------------------- | ----------------- |
| API 响应类型 | `interface ApiResponse<T>` | 泛型包裹          |
| 组件 Props   | `interface ComponentProps` | 显式定义          |
| 组件 Emits   | `interface ComponentEmits` | 显式定义          |
| Store 状态   | `interface StoreState`     | 类型导出          |
| 环境变量     | 扩展 `ImportMetaEnv`       | `env.d.ts` 中声明 |

---

## 5. 通用 JavaScript/TypeScript 规范

### 5.1 语法规范

```typescript
// ✅ 正确：始终使用 ===
if (a === b) {
}

// ❌ 禁止：==（唯一允许的场景是 null 检查）
if (a == null) {
}

// ✅ 正确：使用 const 声明不会重新赋值的变量
const MAX_SIZE = 100
// ❌ 禁止：使用 var
var name = 'value' // ESLint: no-var

// ✅ 正确：使用模板字符串
const msg = `Hello, ${name}!`
// ❌ 禁止：字符串拼接
const msg = 'Hello, ' + name + '!' // ESLint: prefer-template

// ✅ 正确：对返回值进行类型收窄
const result = data as string
// ❌ 避免：非空断言（除非在测试中）
data!.name // ESLint: no-non-null-assertion
```

### 5.2 函数规范

```typescript
// ✅ 正确：纯函数，无副作用
function formatDate(date: Date): string {
  return date.toISOString()
}

// ✅ 正确：async 函数使用 try-catch
async function fetchData() {
  try {
    const res = await api.get('/data')
    return res.data
  } catch (error) {
    console.error('[fetchData] 请求失败:', error)
    throw error
  }
}
```

### 5.3 日志规范

```typescript
// ❌ 禁止（生产环境报错）：无前缀 console.log
console.log('some data')

// ✅ 允许（开发环境警告）：带模块标识
console.warn('[UserModule] 用户数据异常:', error)

// ✅ 正确：使用命名空间前缀
const log = (msg: string) => console.log(`[App] ${msg}`)

// ✅ 正确：仅用于调试，提交前应清理
console.debug('[Debug] current state:', state)
```

### 5.4 注释规范

```typescript
// ✅ 正确：大写字母开头
// 这是一个说明注释

// ❌ 禁止：小写字母开头
// 这是一个说明注释  // ESLint: capitalized-comments

// ✅ 正确：JSDoc 用于公共 API
/**
 * 格式化日期为 yyyy-MM-dd
 * @param date - 日期对象或字符串
 * @returns 格式化后的字符串
 */
function formatDate(date: Date | string): string {}
```

---

## 6. 样式规范

### 6.1 组件样式

```vue
<!-- ✅ 正确：使用 scoped 样式 -->
<style scoped lang="scss">
.card {
  padding: 16px;
}
</style>

<!-- ❌ 禁止：无 scoped 的全局样式（应在 src/style/ 中定义） -->
<style lang="scss">
.card {
  padding: 16px;
}
</style>
```

### 6.2 类名命名

- 推荐使用 BEM 或 Element Plus 兼容风格
- 禁止使用内联 `style` 属性（动态样式除外）
- 全局主题变量在 `src/style/variables.scss` 中管理

---

## 7. Git 提交规范

### 7.1 提交信息格式（Conventional Commits）

```
<type>(<scope>): <subject>

<body>
```

### 7.2 type 类型

| type       | 用途   | 示例                                    |
| ---------- | ------ | --------------------------------------- |
| `feat`     | 新功能 | `feat(user): add user list page`        |
| `fix`      | 修复   | `fix(login): fix redirect loop`         |
| `refactor` | 重构   | `refactor(api): rewrite request module` |
| `style`    | 样式   | `style(button): adjust padding`         |
| `chore`    | 工程化 | `chore: update dependencies`            |
| `docs`     | 文档   | `docs: update README`                   |
| `perf`     | 性能   | `perf(list): optimize render`           |
| `test`     | 测试   | `test(user): add unit tests`            |

### 7.3 提交前检查清单

提交前请确保以下命令全部通过：

```bash
pnpm lint:eslint      # 无 error
pnpm lint:oxlint      # 无 error
pnpm type-check       # 无类型错误
pnpm test:unit        # 测试通过
```

---

## 8. ESLint & Oxlint 规则总览

### 8.1 ESLint 核心规则（`eslint.config.ts`）

| 规则                                             | 级别       | 用途                  |
| ------------------------------------------------ | ---------- | --------------------- |
| `vue/multi-word-component-names`                 | error      | 组件名必须多单词      |
| `vue/define-props-declaration`                   | error      | Props 必须类型推断    |
| `vue/define-emits-declaration`                   | error      | Emits 必须类型推断    |
| `vue/define-macros-order`                        | error      | 宏命令固定顺序        |
| `vue/html-self-closing`                          | error      | HTML 自闭和标签       |
| `vue/component-name-in-template-casing`          | error      | 模板组件名 PascalCase |
| `@typescript-eslint/no-explicit-any`             | warn       | 禁止 any              |
| `@typescript-eslint/ban-ts-comment`              | error      | 禁止 @ts-ignore       |
| `@typescript-eslint/no-unused-vars`              | error      | 禁止未使用变量        |
| `@typescript-eslint/no-require-imports`          | error      | 禁止 require          |
| `@typescript-eslint/consistent-type-definitions` | warn       | 优先 interface        |
| `no-console`                                     | warn/error | 禁止 console          |
| `no-debugger`                                    | error      | 禁止 debugger         |
| `no-empty-function`                              | error      | 禁止空函数            |
| `no-nested-ternary`                              | warn       | 禁止嵌套三元          |
| `eqeqeq`                                         | error      | 必须 ===              |
| `no-unused-expressions`                          | error      | 禁止未使用表达式      |

### 8.2 Oxlint 专项规则（`.oxlintrc.json`）

| 分类                          | 级别  | 说明                       |
| ----------------------------- | ----- | -------------------------- |
| correctness                   | error | 推荐的所有正确性规则       |
| suspicious                    | error | 可疑代码规则               |
| style                         | warn  | 代码风格规则               |
| perf                          | warn  | 性能优化规则               |
| unicorn/filename-case         | warn  | 文件名规范（kebab/pascal） |
| unicorn/no-array-for-each     | warn  | 使用 for...of 代替 forEach |
| unicorn/prefer-ternary        | warn  | 简化 if-else 为三元        |
| unicorn/prefer-query-selector | warn  | 使用 querySelector         |

### 8.3 运行命令速查

```bash
pnpm lint                     # ESLint + Oxlint 同时运行
pnpm lint:eslint              # 仅 ESLint
pnpm lint:oxlint              # 仅 Oxlint（性能扫描）
pnpm lint:oxlint:check        # Oxlint 只报告不修复
pnpm format                   # Prettier 格式化
pnpm type-check               # TypeScript 类型检查
pnpm test:unit                # 运行单元测试
```

---

## 附录：项目配置修复建议

### 1. TSConfig 包含 config 目录

`tsconfig.app.json` 应包含 `config/` 目录以解决 ESLint 解析错误：

```json
{
  "include": ["env.d.ts", "src/**/*", "src/**/*.vue", "config/**/*"]
}
```

### 2. 当前扫描发现的代码问题

运行 `pnpm lint` 后当前存在以下问题，建议逐一修复：

| 文件                           | 问题                      | 级别  |
| ------------------------------ | ------------------------- | ----- |
| `eslint.config.ts`             | import 排序不符合规范     | warn  |
| `eslint.config.ts`             | object keys 未按字母排序  | warn  |
| `config/vite.config.dev.ts`    | 未使用变量 `IP`、`pucIp`  | error |
| `config/vite.config.common.ts` | magic number `1024`、`64` | warn  |
| `config/vite.config.common.ts` | 注释首字母小写            | warn  |

---

> **最后更新**: 2026-05-07
> **维护者**: 项目架构组

_本 README 基于项目实际配置扫描自动生成，约束规则与 ESLint / Oxlint 配置保持同步。_
