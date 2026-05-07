import { mergeConfig } from 'vite';
import baseConfig from './vite.config.common';

export default mergeConfig(baseConfig, {
  build: {
    chunkSizeWarningLimit: 2000,
    commonjsOptions: {
      transformMixedEsModules: true, // 处理混合使用 ESM 和 CommonJS 的情况
    },
    reportCompressedSize: false,
    rollupOptions: {
      output: {
        chunkFileNames: 'static/js/[name]-[hash].js', // 代码分割导致的额外的构建产物的文件名
        entryFileNames: 'static/js/[name]-[hash].js', // 打包入口生成的构建结果
        assetFileNames: 'static/[ext]/[name]-[hash].[ext]', // 重命名构建后生成产物的名字
        manualChunks(id: string) {
          if (
            id.includes('node_modules/vue') ||
            id.includes('node_modules/vue-router') ||
            id.includes('node_modules/vue-i18n') ||
            id.includes('node_modules/@hyt/arco-design') ||
            id.includes('node_modules/core-js') ||
            id.includes('node_modules/echarts') ||
            id.includes('node_modules/vue-echarts')
          ) {
            return 'vue';
          }
          if (id.includes('node_modules/@hyt/gis-media-ui-dem-v3')) {
            return 'media';
          }
        },
      },
    },
    targets: 'es2015',
    terserOptions: {
      format: {
        comments: false, // 移除所有注释
      },
    },
  },
  mode: 'production',
  plugins: [],
});
