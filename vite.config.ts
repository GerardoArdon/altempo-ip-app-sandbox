import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import linaria from '@linaria/vite'
import reactSvgrPlugin from 'vite-plugin-svgr'
import { fileURLToPath, URL } from 'url'

type Props = {
  mode: string
}

// https://vite.dev/config/
export default ({ mode }: Props) => {
  const viteEnv = loadEnv(mode, './', 'ATP_')

  return defineConfig({
    base: '/',
    plugins: [
      react(),
      reactSvgrPlugin({
        include: '**/*.svg?react'
      }),
      linaria()
    ],
    resolve: {
      alias: [
        {
          find: '@',
          replacement: fileURLToPath(new URL('./src', import.meta.url))
        },
        {
          find: '@assets',
          replacement: path.resolve(__dirname, './src/assets/')
        }
      ]
    },
    define: {
      atpenv: viteEnv
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: undefined
        }
      }
    },
    optimizeDeps: {
      include: ['moment', 'moment/locale/es']
    }
  })
}
