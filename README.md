# ひらがなよめ丸

幼児〜小学校低学年向けの、ひらがな（あ行〜わ行・46文字）の学習アプリです。ホーム画面で行をえらんで使います。

- ① おぼえる（5つのステップ）
- ② チャレンジ おんどく（10問タイムアタック・マイク判定）
- おまけ：よめ丸シューティング（46文字ぜんぶ「よめたよ」になると ホームに出ます）
  - おちてくる ひらがなカードを 声で よんで GET。カードの絵の ことばを あつめると スタンプ（46こで コンプリート）
  - 単体の公開ページ：https://amatsukaze3.github.io/yomemaru-shooting/

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/

- `index.html` … 公開用（1ファイルで動きます）
- `source/` … React 19 / TypeScript / Tailwind CSS のソース（`npm install` → `npm run build:single`）
  - シューティングは `source/src/shooting/`。単体版は `npm run build:single:shoot`（→ `dist-single-shoot/shooting.html` を yomemaru-shooting リポジトリの `index.html` に）
- `tools/shoot-voice/` … シューティングの ずんだもん音声の セリフと 生成スクリプト（VOICEVOX が うごいている状態で `python3 tools/shoot-voice/make_voices.py`。GitHub では `voice-gen` ブランチに push すると Actions で生成）

こえ：VOICEVOX:ずんだもん／VOICEVOX:黒沢冴白（ひらがなじゃままるくん）

## カタカナはなちゃん（`katakana/`）

ひらがなよめ丸と同じしくみで、カタカナ（ア行〜ワ行・46文字）を読めるようにするアプリです。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/katakana/

- `katakana/index.html` … 公開用（1ファイルで動きます）
- `katakana/shooting/index.html` … はなちゃんシューティング だけの ページ（https://amatsukaze3.github.io/hiragana-yomemaru/katakana/shooting/ 。`npm run build:single:shoot` → `dist-single-shoot/shooting.html` をここに）
- `katakana/source/` … ソース（`npm install` → `npm run build:single` → `dist-single/index.html` を `katakana/index.html` に）
- `katakana/tools/voice/` … こえ（VOICEVOX:東北ずん子、じゃままるくんは VOICEVOX:黒沢冴白）の セリフと 生成スクリプト
- `katakana/tools/cards/` … カード絵（いただいたPDFから文字を消した線画）の 作りかた
- 端末に保存するきろくは `hanachan:` で始まるキーなので、ひらがなよめ丸のきろくとは まざりません

こえ：VOICEVOX:東北ずん子／VOICEVOX:黒沢冴白（カタカナはなちゃん）

## ひらがなデイジーちゃん（`daisy/`）

英語だけを話す子むけの ひらがなアプリです（画面は英語、カードの絵は カタカナはなちゃん と同じ）。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/daisy/

- `daisy/index.html` … 公開用（1ファイルで動きます）
- `daisy/shooting/index.html` … デイジーちゃんシューティング だけの ページ（https://amatsukaze3.github.io/hiragana-yomemaru/daisy/shooting/）
- `daisy/source/` … ソース（`npm install` → `npm run build:single` → `dist-single/index.html` を `daisy/index.html` に）
- `daisy/tools/voice/` … こえ（VOICEVOX:四国めたん、じゃままるくんは VOICEVOX:黒沢冴白）の セリフと 生成スクリプト
- 端末に保存するきろくは `daisy:` で始まるキーなので、ほかの アプリの きろくとは まざりません

こえ：VOICEVOX:四国めたん／VOICEVOX:黒沢冴白（ひらがなデイジーちゃん）

## ローマ字フローラちゃん（`romaji/`）

ひらがなが よめる子が、ローマ字（a〜n の 46もじ）を よめるように なる アプリです。カタカナはなちゃん の しくみを そのまま つかい、画面に ローマ字を だします（音声判定は かなの 音で おこなう）。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/romaji/

- `romaji/index.html` … 公開用（1ファイルで動きます）
- `romaji/shooting/index.html` … フローラちゃんシューティング だけの ページ（`npm run build:single:shoot` → `dist-single-shoot/shooting.html` をここに）
- `romaji/source/` … ソース（`npm install` → `npm run build:single` → `dist-single/index.html` を `romaji/index.html` に）
  - つづり方は `src/lib/romaji.ts`（あたらしい ローマ字（令和7年 内閣告示）／訓令式／りょうほう。カード とうろく の 画面で えらべる）
  - 4本線と なぞり書きの 書きはじめは `src/lib/fourLines.ts`（文字は Andika）
- `romaji/tools/voice/` … こえ（VOICEVOX:小夜/SAYO、じゃままるくんは VOICEVOX:黒沢冴白）の セリフと 生成スクリプト。`romaji-voice-gen` ブランチに push すると Actions（`.github/workflows/romaji-voice.yml`）で つくる
- 端末に保存するきろくは `flora:` で始まるキーなので、ほかの アプリの きろくとは まざりません

こえ：VOICEVOX:小夜/SAYO／VOICEVOX:黒沢冴白（ローマ字フローラちゃん）

## ひらがなよめ丸 スペシャルモーラ（`mora/`）

特殊音（濁音・半濁音・拗音・長音・撥音・拗長音・促音）の よめ丸です。ひらがなよめ丸のソースを もとにした 別コピー。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/mora/

- `mora/index.html` … 公開用（1ファイルで動きます）
- `mora/source/` … ソース（`npm install` → `npm run build:single` → `dist-single/index.html` を `mora/index.html` に）
  - カードと ことば：`src/data/kana.ts`（1つの 音＝濁音・半濁音・拗音、ことば＝長音・撥音・拗長音・促音）
  - 絵は まだ ない（`image: ''` のあいだは「もじ＋ことば」の カード）。設定の「カード とうろく」から 絵を 入れられる
- 端末に保存するきろくは `mora:` で始まるキー。声の登録と 先生の暗証番号は ひらがなよめ丸と 共通
- シューティングは なし（あとで）

こえ：VOICEVOX:ずんだもん

## ローマ字フローラちゃん おおもじ（`romaji-oomoji/`）

ローマ字の 大文字（A〜N の 46もじ）を よめるように なる アプリです。すこし お姉さんに なった フローラちゃんが おしえて くれます。ローマ字フローラちゃん（`romaji/`）の しくみを そのまま つかい、カードの 絵は カタカナはなちゃん・ひらがなデイジーちゃんと おなじ 線画（AISU・KAMERA …）です。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/romaji-oomoji/

- `romaji-oomoji/index.html` … 公開用（1ファイルで動きます）
- `romaji-oomoji/shooting/index.html` … フローラちゃんシューティング おおもじ だけの ページ
- `romaji-oomoji/source/` … ソース（`npm install` → `npm run build:single` → `dist-single/index.html` を `romaji-oomoji/index.html` に）
- `romaji-oomoji/tools/voice/` … こえ（1もじ・セリフは フローラちゃんと おなじ。カードの ことばだけ `romaji-oomoji-voice-gen` ブランチに push して Actions で つくる）
- `romaji-oomoji/tools/font/` … 大文字の I を たて線 1本に した Andika の つくりかた
- 端末に保存するきろくは `flora2:` で始まるキーなので、ほかの アプリの きろくとは まざりません

こえ：VOICEVOX:小夜/SAYO／VOICEVOX:黒沢冴白（ローマ字フローラちゃん おおもじ）

## じゃままるくんモード 単独アプリ（`jamamaru/`）

ひらがなよめ丸の「これで ばっちり モード」だけを、3もじを じぶんで えらんで あそべる アプリにしたもの。

公開ページ：https://amatsukaze3.github.io/hiragana-yomemaru/jamamaru/

- 五十音表から 3もじ えらぶ → れんしゅう 4ステップ（イラスト・なぞり・おいかけ・マイク）→ じゃままるくんと バトル（9もん）。「すぐ バトル！」で れんしゅうを とばせる
- `jamamaru/index.html` … 公開用（1ファイルで動きます）。`jamamaru-icon.png` は ホーム画面の アイコン
- ソースは よめ丸の `source/` の中（`jamamaru.html`・`src/jamamaru/`）。れんしゅうと バトルは 本体と おなじ `src/shooting/Batchiri.tsx`
- つくりかた：`source/` で `npm run build:single:jama` → `dist-single-jama/jamamaru.html` を `jamamaru/index.html` に
- 合格の きじゅんは、はじめから「ぼおん ごうかく」（母音が あえば 合格）。先生方の 体験用。せんせいメニューで「しおん ごうかく」に かえられる。この きじゅんは ひらがなよめ丸と べつに おぼえる
- こえの とうろく・暗証番号・まちがいの きろくは、おなじ 端末の ひらがなよめ丸と 共通

こえ：VOICEVOX:ずんだもん／VOICEVOX:黒沢冴白（じゃままるくんモード）
