import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Eraser, Play, Volume2, X } from 'lucide-react'
import jamamaru from '../assets/jamamaru.webp'
import { ROWS, type Kana } from '../data/kana'
import { speak } from '../lib/audio'
import { sayBt } from '../shooting/voices'

/** えらぶ もじの かず（カンペキテストは 3もじ × 3かい） */
export const PICK_N = 3

/** や行・わ行の ぬけている ところ（あ・い・う・え・お の 何ばんめか） */
const DAN: Partial<Record<Kana, number>> = { や: 0, ゆ: 2, よ: 4, わ: 0, を: 4, ん: 0 }

/** 五十音表の ます：gyo＝なん行め（ん は いちばん あと）、dan＝あ段〜お段 */
const CELLS = ROWS.flatMap((row, r) => row.kana.map((k, i) => ({ k, gyo: k === 'ん' ? ROWS.length : r, dan: DAN[k] ?? i })))
const GYO_N = ROWS.length + 1

/** よこ長の 画面か（よこ長は 学校の 五十音表と おなじ 右から たて書き、たて長は 1行ずつ よこ並び） */
function useWide() {
  const query = '(orientation: landscape)'
  const [wide, setWide] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const m = window.matchMedia(query)
    const on = () => setWide(m.matches)
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [])
  return wide
}

/**
 * れんしゅうする 3もじを 五十音表から えらぶ 画面。
 * もじを おすと 読みあげる（読めない 子も 音を たしかめて えらべる）。もう一度 おすと はずれる。
 * greet：れんしゅうから もどって きた とき（音が もう 出せる）は、ずんだもんが よびかける
 */
export function PickScreen({ chosen, onChange, onStart, greet }: { chosen: Kana[]; onChange: (k: Kana[]) => void; onStart: () => void; greet: boolean }) {
  const wide = useWide()
  const full = chosen.length >= PICK_N

  useEffect(() => {
    if (!greet) return
    const t = window.setTimeout(() => sayBt('pick'), 300)
    return () => window.clearTimeout(t)
  }, [greet])

  const toggle = (k: Kana) => {
    speak(k)
    if (chosen.includes(k)) onChange(chosen.filter((c) => c !== k))
    else if (!full) onChange([...chosen, k])
  }

  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-violet-50 via-stone-50 to-amber-50">
      <header className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-3 pt-2 sm:pt-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <motion.img
            src={jamamaru}
            alt="ひらがなじゃままるくん"
            draggable={false}
            className="h-16 w-auto select-none sm:h-20 [@media(max-height:500px)]:h-12!"
            animate={{ y: [0, -5, 0], rotate: [0, -3, 3, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div>
            <h1 className="text-2xl font-bold leading-tight text-violet-700 sm:text-3xl [@media(max-height:500px)]:text-xl!">じゃままるくんモード</h1>
            <div className="flex items-center gap-2">
              <p className="text-sm text-stone-600 sm:text-lg [@media(max-height:500px)]:text-sm!">
                もじを <span className="font-bold text-violet-700">3つ</span> えらんでね
              </p>
              <button
                type="button"
                onClick={() => sayBt('pick')}
                aria-label="せつめいを きく"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-violet-200 bg-white text-violet-600"
              >
                <Volume2 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* えらんだ もじ（おすと はずれる） */}
        <div className="flex gap-3" aria-live="polite">
          {Array.from({ length: PICK_N }, (_, i) => {
            const k = chosen[i]
            return k ? (
              <motion.button
                key={k}
                type="button"
                onClick={() => toggle(k)}
                aria-label={`${k} を はずす`}
                className="font-card relative flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-violet-400 bg-white text-4xl text-stone-900 shadow-[0_4px_0_#ddd6fe] sm:h-20 sm:w-20 sm:text-5xl [@media(max-height:500px)]:h-12! [@media(max-height:500px)]:w-12! [@media(max-height:500px)]:text-3xl!"
                initial={{ scale: 0.4 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 16 }}
              >
                {k}
                <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-stone-500 text-white">
                  <X size={14} />
                </span>
              </motion.button>
            ) : (
              <span key={`empty-${i}`} className="flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-dashed border-violet-200 text-2xl font-bold text-violet-300 sm:h-20 sm:w-20 [@media(max-height:500px)]:h-12! [@media(max-height:500px)]:w-12!">
                {i + 1}
              </span>
            )
          })}
        </div>
      </header>

      <main className="min-h-0 flex-1 px-3 py-2 sm:px-5 sm:py-3 [@media(max-height:500px)]:py-1.5!">
        <div
          className={`mx-auto grid h-full gap-1.5 sm:gap-2 ${wide ? 'max-h-[560px] max-w-6xl' : 'max-w-xl'}`}
          style={{
            gridTemplateColumns: `repeat(${wide ? GYO_N : 5}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${wide ? 5 : GYO_N}, minmax(0, 1fr))`,
          }}
          role="group"
          aria-label="五十音表"
        >
          {CELLS.map(({ k, gyo, dan }) => {
            const n = chosen.indexOf(k)
            const on = n >= 0
            return (
              <button
                key={k}
                type="button"
                onClick={() => toggle(k)}
                aria-pressed={on}
                // よこ長：あ行が いちばん 右（たて書き）。たて長：あ行が いちばん 上
                style={{
                  gridColumn: wide ? GYO_N - gyo : dan + 1,
                  gridRow: wide ? dan + 1 : gyo + 1,
                  fontSize: wide ? 'min(5vw, 7.5vh)' : 'min(8vw, 3.8vh)',
                }}
                className={`font-card relative flex min-h-0 items-center justify-center rounded-xl border-2 leading-none transition-opacity active:scale-95 sm:rounded-2xl [@media(max-height:500px)]:rounded-lg! ${
                  on ? 'border-violet-700 bg-violet-500 text-white shadow-[0_3px_0_#6d28d9]' : `border-violet-200 bg-white text-stone-900 shadow-[0_3px_0_#ddd6fe] ${full ? 'opacity-40' : ''}`
                }`}
              >
                {k}
                {on && <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[11px] font-bold text-violet-700 sm:right-1 sm:top-1 sm:h-5 sm:w-5 sm:text-xs">{n + 1}</span>}
              </button>
            )
          })}
        </div>
      </main>

      <footer className="px-3 pb-[max(8px,env(safe-area-inset-bottom))]">
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onChange([])}
            disabled={chosen.length === 0}
            className="flex h-14 items-center gap-2 rounded-full border-2 border-amber-300 bg-white px-5 text-lg font-bold text-stone-700 shadow-[0_4px_0_#fde68a] disabled:opacity-40 sm:h-16 sm:text-xl [@media(max-height:500px)]:h-11! [@media(max-height:500px)]:text-base!"
          >
            <Eraser size={22} /> ぜんぶ けす
          </button>
          <motion.button
            type="button"
            onClick={onStart}
            disabled={!full}
            whileTap={full ? { scale: 0.94 } : undefined}
            animate={full ? { scale: [1, 1.06, 1] } : { scale: 1 }}
            transition={{ duration: 0.9, repeat: full ? Infinity : 0 }}
            className="flex h-14 items-center gap-2 rounded-full bg-orange-500 px-7 text-xl font-bold text-white shadow-[0_5px_0_#c2410c] disabled:bg-stone-300 disabled:shadow-none sm:h-16 sm:text-2xl [@media(max-height:500px)]:h-11! [@media(max-height:500px)]:text-lg!"
          >
            <Play size={24} /> はじめる
          </motion.button>
        </div>
        <p className="mt-2 flex flex-wrap justify-center gap-x-3 text-center text-[11px] text-stone-400 sm:text-xs [@media(max-height:500px)]:mt-1! [@media(max-height:500px)]:text-[10px]!">
          <span>
            © 2026 TOSS中丹教育サークル 大松幹生 /{' '}
            <a href="../terms.html" target="_blank" rel="noopener" className="text-stone-500 underline">
              利用規約
            </a>
            （商用利用不可）
          </span>
          <span>こえ：VOICEVOX:ずんだもん／VOICEVOX:黒沢冴白</span>
        </p>
      </footer>
    </div>
  )
}
