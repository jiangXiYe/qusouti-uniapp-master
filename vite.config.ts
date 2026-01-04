import { defineConfig, PluginOption } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import AutoImport from 'unplugin-auto-import/vite'
import tailwindcss from 'tailwindcss'
import uniTailwind from '@uni-helper/vite-plugin-uni-tailwind'
import uniPages from '@uni-helper/vite-plugin-uni-pages'
import ViteRestart from 'vite-plugin-restart'
import path from 'node:path'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    AutoImport({
      imports: ['vue', 'uni-app'],
      dts: 'src/types/auto-import.d.ts',
      eslintrc: { enabled: true },
      vueTemplate: true // default false
    }) as PluginOption,
    uniTailwind(),
    uniPages({
      exclude: ['**/components/**/**.*'], // 排除的文件
      routeBlockLang: 'json5', // 虽然设了默认值，但是vue文件还是要加上 lang="json5", 这样才能很好地格式化
      // homePage 通过 vue 文件的 route-block 的type="home"来设定
      // pages 目录为 src/pages，分包目录不能配置在pages目录下
      subPackages: ['src/pages-sub'], // 是个数组，可以配置多个，但是不能为pages里面的目录
      dts: 'src/types/uni-pages.d.ts' // 生成的类型文件，默认是 src/types/uni-pages.d.ts
    }),
    uni(),
    ViteRestart({
      // 修改vite.config.js文件则不需要重新运行也生效配置
      restart: ['vite.config.js']
    })
  ],
  css: {
    postcss: {
      plugins: [tailwindcss]
    }
  },
  resolve: {
    alias: {
      '@': path.join(process.cwd(), './src'),
      '@img': path.join(process.cwd(), './src/static')
    }
  }
})
