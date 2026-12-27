import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build:single`        … よめ丸（dist-single/index.html）
// `npm run build:single:shoot`  … よめ丸シューティング（dist-single-shoot/shooting.html）
// `npm run build:single:jama`   … じゃままるくんモード 単独アプリ（dist-single-jama/jamamaru.html → リポジトリの jamamaru/index.html）
const single = process.env.SINGLE === '1'
const app = process.env.APP === 'shoot' ? 'shoot' : process.env.APP === 'jama' ? 'jama' : 'main'
const PAGE = { main: 'index.html', shoot: 'shooting.html', jama: 'jamamaru.html' }
const OUT = { main: 'dist-single', shoot: 'dist-single-shoot', jama: 'dist-single-jama' }

/** じゃままるくんモードで つかわない 音声（シューティングの スタンプ・ことば・かけごえ、アセスメント）は 入れない（読みこみを かるく する） */
const skipUnusedVoices: Plugin = {
  name: 'jama-skip-unused-voices',
  enforce: 'pre',
  load(id) {
    return /\/assets\/voice\/(shoot\/(s|w|sh)_|assess_)[^/]*\.mp3$/.test(id.split('?')[0]) ? 'export default ""' : null
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(app === 'jama' ? [skipUnusedVoices] : []), ...(single ? [viteSingleFile()] : [])],
  build: {
    assetsInlineLimit: single ? 100_000_000 : 4096,
    outDir: single ? OUT[app] : 'dist',
    rollupOptions: {
      input: single
        ? resolve(__dirname, PAGE[app])
        : { main: resolve(__dirname, PAGE.main), shooting: resolve(__dirname, PAGE.shoot), jamamaru: resolve(__dirname, PAGE.jama) },
    },
  },
})
