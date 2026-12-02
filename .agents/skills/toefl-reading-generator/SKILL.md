---
name: toefl-reading
description: >
  TOEFL Reading セクションの問題JSONを生成するスキル。
  「TOEFL Readingの問題作って」「Complete the Words」「Read in Daily Life」
  「Academic Passage」「TOEFL Readingの練習」などの発言でトリガーする。
  TOEIC Readingや他のTOEFLセクションには使わない。
---

# TOEFL Reading Section

## 先に確認すること

- `../english-question-generator/references/question-schemas.md` を先に読む
- 生成対象タスクの既存サンプルを `public/questions/toefl/reading/` で確認する

## タスク一覧

| タスク                | 保存先                                           | パッセージの長さ | 設問数                       |
| --------------------- | ------------------------------------------------ | ---------------- | ---------------------------- |
| Complete the Words    | `public/questions/toefl/reading/complete-words/` | 65-100 words     | 1パッセージにつき10 blanks   |
| Read in Daily Life    | `public/questions/toefl/reading/daily-life/`     | 40-150 words     | 1 text × 2〜3 questions      |
| Read Academic Passage | `public/questions/toefl/reading/academic/`       | 180-230 words    | 1 passage × 5 questions      |

## 本番との差を生まないための指針

仕様（語数・設問数・JSON）は `question-schemas.md` が正。ここでは「本番らしさ」を作るコツをまとめる。
出典: ETS公式 Test Blueprint & Specifications (2026) と公式フル模試の観察。市販教材の問題は流用しない。

### Complete the Words（Reading 50問中30問を占める最重要タスク）

実問題20本の観察に基づく。

- **書き方の順番**: 段落を書く → `scripts/fill-blanks.py <json>` で空欄を機械的に選ぶ → 出力を見て、空欄の並び（第2文と第3文の前半）が良い問題になっているか確認し、だめなら**文を書き直して**再実行する。items を手で選ばない。空欄にしたい語を先に決めてから文を作るのも禁止
- **段落の形**: 4〜6文・70〜100語の百科事典風の説明文。第1文は17〜28語と長めのトピック文で、空欄はない。空欄は第2文から始まり、第3文（まれに第4文）の前半で10個に達する。残りの1〜3文は空欄なしで、例・歴史・現状・意義を述べて締める
- **第1文の型**: 定義（「X is a/the …」が最多）、問いかけ（Why do people laugh? / What is the difference between …?）、時代を示す書き出し（In the late thirteenth century, …）、範囲（From the Alps … to the Andes, …）、数字で驚かせる事実（… dozens of times every second）
- **締めの型**: Today, … / However, … / For this reason, … / Even so, … / 現代とのつながりや一般化
- **話題**: 発明史（眼鏡、印刷機、テレビ、3Dプリンタ）、自然科学（雷、山、砂漠、熱帯雨林、火星、渡り鳥、風力）、社会科学・心理学（笑い、記憶、発達、経済学、観光）、文化（オーケストラ、童話）。中立的で、you や意見を入れない
- **空欄の中身は難易度で2種類に分かれる**。両方を作り分ける
  - 易: 具体的な話題、短い文。機能語が4〜6個（by, its, to, of, the, which, how, are, and）、内容語は高頻度語（walls, built, year, travel, cheap, warm）
  - 難: 学術的なレジスターで、1文が20語以上。機能語は1〜3個で、内容語は B2〜C1 の学術語（flourish, distinguish, preserve, withstand, conserve, stimuli, manuscripts, accessible, previously, organisms）。hint が長く、残りも長い（commu|nities, tempe|rature）
- **解答を文法で一つに決める（本番の要）**: hint だけでは複数の語が入りうるのが普通で、それが狙い。品詞・数・語形・成句で一つに絞れるように文を作る。実際に受験者が間違えた例:
  - 品詞・語形: conne→connecting（connection ではない。of の後の動名詞）、cos→costly（costed ではない）、bre→breathe（breath ではない）、wa→warm（warmth ではない）、commu→communities（communicate ではない）、with→withstand（with で止めない）
  - 数: sti→stimuli（stimulus ではない）、mod→models（module ではない）
  - 似た綴り: pa→part（past ではない）、w→way / w→why、re→relax（reach ではない）、gr→grain（grown ではない）、pla→plants（planet ではない）、astro→astronauts（astronomer ではない）、ra→range（ranger ではない）
  - 成句: for the most part / for example / on the other hand / such as / the higher …, the colder …
- 正解はすべて小文字の1語。文頭の語・固有名詞・数字・ハイフン語（bottom-up, mid-twentieth）・1文字語は空欄にならず、そこで1語ずれる

### Read in Daily Life

- 1本ずつ作る。短い（40〜80語・2問）か長い（100〜150語・3問）のどちらかに寄せる
- 本番らしい素材: 掲示（ペーパーレス化・施設閉鎖）、SNS投稿（イベント告知）、予約確認メール、販促・招待メール、標識、メニュー
- 設問の型: 主目的（What is the main purpose of…?）、詳細（いつ・何を持参・どう申し込む）、読み手や関係についての推論、発信者の特定（What type of business most likely…?）
- distractor は本文の語を別の役割で再利用する（ペーパーレス化の掲示なのに "a paper supplier"、本文中の別の日付など）
- 語彙は日常語。難しさは推論・目的把握で出し、難語では出さない

### Read an Academic Passage

- 180〜230語・3段落・タイトル付き。「概念 → 研究・証拠 → 含意」の流れ
- 5問は mainIdea / vocabulary / detail / negativeFactual / rhetoricalPurpose / inference から重複少なく選ぶ。文挿入・要約は作らない
- rhetoricalPurpose は「Why does the author mention X?」で、正解は「〜を例証するため」型

## 自己チェック（保存前に必ず確認）

- [ ] Complete the Words: items は `fill-blanks.py` の出力のまま（手で直していない）／最後の文に空欄がない
- [ ] Complete the Words: hint から考えられる別の語を各空欄で1つ以上挙げ、文法・文脈で排除できる。2つ以上の正解が残る空欄がない
- [ ] Complete the Words: 易・難のどちらを狙ったかが、機能語の数と語彙レベルに出ている
- [ ] Daily Life: 語数と設問数の組（40〜80語→2問、100〜150語→3問）が合っている
- [ ] 正解の根拠が本文中に1か所で特定でき、distractor が本文の語を流用している
- [ ] `npx vitest run src/lib/toefl-reading` が通る

## 実行手順

1. `scripts/make-question.sh <task>` または `scripts/generate-template.py <task>` で雛形JSONを作成
   - `generate-template.py` はスキル内の `scripts/` に同梱されているPythonスクリプト
   - 使用例: `python3 .agents/skills/toefl-reading-generator/scripts/generate-template.py daily-life`
2. `TODO` を本番問題に置換（Complete the Words は paragraph だけ書き、`python3 .agents/skills/toefl-reading-generator/scripts/fill-blanks.py <json>` で items を埋める）
3. JSON構造を `question-schemas.md` と照合
4. 保存先パスを報告
