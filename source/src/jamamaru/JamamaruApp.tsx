import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { Kana } from '../data/kana'
import { installUnlockListener } from '../lib/audio'
import { CardsProvider } from '../lib/cards'
import { loadUserFont } from '../lib/font'
import { Batchiri } from '../shooting/Batchiri'
import { PickScreen } from './PickScreen'

/**
 * じゃままるくんモード（単独アプリ。公開は リポジトリの `jamamaru/`）
 * 3もじを 五十音表から じぶんで えらぶ → 「これで ばっちり モード」（れんしゅう 4ステップ → じゃままるくんと バトル）。
 * れんしゅうと バトルの 中身は 本体と おなじ `shooting/Batchiri.tsx` なので、あちらを 直せば こちらも 直る（build しなおす）。
 * こえの とうろく・せんせいの 暗証番号・合格の きじゅん・まちがいログは、おなじ 端末の ひらがなよめ丸と 共通。
 */
export default function JamamaruApp() {
  const [chosen, setChosen] = useState<Kana[]>([])
  const [playing, setPlaying] = useState(false)
  const [played, setPlayed] = useState(false)

  useEffect(() => {
    installUnlockListener() // iOS/Safari：最初のタップで音をアンロック
    void loadUserFont()
  }, [])

  return (
    <CardsProvider>
      <div className="no-touch-scroll h-full overflow-hidden bg-stone-50 pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
        <AnimatePresence mode="wait">
          <motion.div key={playing ? 'play' : 'pick'} className="h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
            {playing ? (
              <Batchiri chosen pick={{ kana: chosen, fromLog: chosen.length }} onExit={() => setPlaying(false)} />
            ) : (
              <PickScreen
                chosen={chosen}
                onChange={setChosen}
                greet={played}
                onStart={() => {
                  setPlayed(true)
                  setPlaying(true)
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </CardsProvider>
  )
}
