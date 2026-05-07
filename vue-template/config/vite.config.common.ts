import { defineConfig, PluginOption } from 'vite';
import vue from '@vitejs/plugin-vue';
// 打包后的静态文件（如 JS、CSS、HTML）生成压缩包（如 .gz 或 .br 文件），让网站访问速度更快
import vitePluginCompression from 'vite-plugin-compression';
import { resolve } from 'path';
import legacy from '@vitejs/plugin-legacy';
// 让你在使用 Vue3 的 <script setup> 语法糖时，能直接在标签上给组件命名
import vueSetupExtend from 'vite-plugin-vue-setup-extend';
import svgLoader from 'vite-svg-loader';
import { createMpaPlugin, createPages } from 'vite-plugin-virtual-mpa';
// 兼容阿拉伯语
import rtlcss from 'postcss-rtlcss';

export default defineConfig({
  plugins: [
    vue(),
    vitePluginCompression({
      threshold: 1024 * 64,
      // deleteOriginFile: true // 删除源文件
    }),
    svgLoader({
      svgo: true,
      svgoConfig: {
        multipass: true,
        plugins: [
          { name: 'removeTitle', active: true }, // 移除 <title>
          { name: 'removeDesc', active: true }, // 移除 <desc>
        ],
      },
      defaultImport: 'url',
    }),
    legacy({
      targets: ['chrome >= 110', 'safari >= 12', 'Firefox >= 115'],
      additionalLegacyPolyfills: ['regenerator-runtime/runtime'],
      renderLegacyChunks: true,
    }),
    vueSetupExtend(),
    createMpaPlugin({
      htmlMinify: true, //是否压缩html文件
      //地址重定向，开发环境，需要下载的路由，做跳转
      rewrites:
        process.env.NODE_ENV === 'development'
          ? [
              {
                //后端下载链接本地跳转
                from: /^\/(edsDownload|minioUrl|lang|thirdpartyapigw|map)(\/.*)?$/,
                to: (e) => e.parsedUrl.path || '/index.html',
              },
              { from: /\/$/, to: () => '/index.html' },
            ]
          : undefined,
      template: 'index.html', //html模板入口
      pages: createPages([
        {
          name: '',
          filename: 'index.html',
          entry: '/src/main.ts',
          data: {
            vTime: JSON.stringify(Date.now()),
          },
        },
      ]),
    }) as PluginOption[],
    // viteMockServe({
    //   mockPath: 'mock',
    //   supportTs: false
    // })
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, '../src'),
      '@api': resolve(__dirname, '../src/api'),
      '@view': resolve(__dirname, '../src/views'),
      '@comp': resolve(__dirname, '../src/components'),
      '@lang': resolve(__dirname, '../src/lang'),
      '@route': resolve(__dirname, '../src/routes'),
      '@store': resolve(__dirname, '../src/store'),
      '@util': resolve(__dirname, '../src/util'),
      '@style': resolve(__dirname, '../src/style'),
      '@layout': resolve(__dirname, '../src/layout'),
      '@assets': resolve(__dirname, '../src/assets'),
      'vue-i18n': 'vue-i18n/dist/vue-i18n.cjs.js',
    },
  },
  css: {
    postcss: {
      plugins: [rtlcss()],
    },
  },
});
