# 解説と背景知識の書き方

TOEFL Reading / Listening の全タスクで、次の3つを入れる。

| フィールド | 置き場所 | 役割 | 長さ |
| --- | --- | --- | --- |
| `explanation` | 各設問 | 正解の核心を1〜2文で言い切る | 20〜35語 |
| `walkthrough` | 各設問 | 正解までの手順を段階で見せる | 2〜4段・合計50〜90語 |
| `background` | 各設問 | 採点に不要な余談（折りたたみ表示） | 2〜3文・25〜60語 |

`background` は文字列ではなくオブジェクトにする。

```json
"background": {
  "title": "A swimming furnace",
  "text": "Sea otters often float on their backs and hold hands while they sleep, so the group does not drift apart. Their fur has far more hairs per square inch than a human head."
}
```

Complete the Words だけは形が違う。設問がないので、ファイル直下に `context` と `walkthrough`、各空欄に `items[].explanation` を置く（[4節](#4-complete-the-words-の解説)）。

解説は「正解の言い換え」ではなく、受験者が試験中にたどる思考を再現する。背景知識は「解くのに要らないが、読んで得した気分になる話」にする。この2つを混ぜない。

---

## 1. `explanation` は結論、`walkthrough` は道

`explanation` はフィードバックの1行目に出る。正解の根拠を短く言い切る。手順はここに詰め込まず、`walkthrough` に分ける。

悪い例（長すぎる）:

> The question asks why otters eat so much. Paragraph 1 says they must do it "to fuel their high metabolism." That phrase names the cause, so the reason is their metabolism, not their size. A reverses the passage because otters lack blubber.

良い例（結論だけ）:

> The passage names the cause directly: otters must eat a quarter of their body weight "to fuel their high metabolism." A reverses the passage, which says they lack blubber.

`walkthrough` は `{ "label", "text" }` の配列にする。`label` は任意だが、3段以上なら付ける。

```json
"walkthrough": [
  {
    "label": "Find the evidence",
    "text": "Paragraph 1 gives the reason in a purpose phrase: \"to fuel their high metabolism.\" That phrase answers why, not what."
  },
  {
    "label": "Check the question",
    "text": "The question asks why otters eat so much, so the answer must name the biological demand behind the appetite. \"High metabolism\" does that; size and young do not appear."
  },
  {
    "label": "Cut the trap",
    "text": "A sounds like the opposite of the truth: the passage says otters \"lack a thick layer of blubber,\" so blubber cannot be the reason."
  }
]
```

**3つの段を基本にする**

1. **根拠を探す** — 段落番号か話者を名指しし、12語以内で引用する（`Paragraph 2 says "..."`）
2. **橋を架ける** — 引用から正解へどうつながるかを説明する。言い換え、推論1歩、文法、談話標識のどれか（`That means ...`）
3. **罠を切る** — 最も紛らわしい誤答がなぜ違うかを1文で示す（`A sounds plausible, but ...`）

必要なら4段目に「問いに戻って確認する」を足す。受験者が実際に迷うところ（時制、主語の一致、別の話者）を優先する。

**label の付け方**

- 良い: `Find the evidence` / `Read the comparison` / `Check the wrong options` / `First pass` / `Second pass`
- 悪い: `Step 1` / `Explanation` / `Important`

**やらないこと**

- `explanation` と `walkthrough` で同じ文を繰り返す
- 本文を長く引用する（12語を超える引用は読ませない）
- 誤答4つをすべて説明する（1つで足りる）
- `walkthrough` を1段だけにする（それなら `explanation` に統合する）
- 選択肢の記号と `correctIndex` をずらす

---

## 2. 設問タイプ別の「橋」

| タスク / type | 橋の架け方 | 切る誤答 |
| --- | --- | --- |
| vocabulary | 文脈の手がかり（対比 `however`、例示 `such as`、同格 `—`）→ 語の意味 | その文に入れると意味が破綻する語 |
| detail | 誰が / いつ / どこ / 何を、を本文の言い換えで特定 | 同じ段落の別の情報 |
| inference | 2つの事実 → **1歩だけ**進める | 言い過ぎ（`all`, `always`, `mainly`）、方向の逆転 |
| rhetoricalPurpose | 直前の主張 → その例・数字の役割 | 本文と逆の役割 |
| negativeFactual | 列挙された3つを確認 → 残りが本文にない | 本文の別の文脈に出た語 |
| insertSentence | `these` / `such` / `it` の指す先 → 前後のつながり | 同じ語を含むが指す先が違う文 |
| listening detail | 誰の発言か → 引用 → 役割 | 別の曜日・別の人物・却下された案 |
| listening inference | 2つの発言を並べる → 1歩 | 片方だけでは言えないこと |
| Choose a Response | 発話の機能（wh 疑問 / 否定疑問 / 提案）→ 応答の型 | 発話の語を別の意味で使ったもの |
| purpose / attitude | 発言の直前直後 → 話者の意図・感情 | 話題の関連語だけ合うもの |

### vocabulary の例

`explanation`:

> The sentence pairs "deterring" with "keeping animals away," so it means discouraging, not attracting or observing.

`walkthrough`:

1. `Read the pair` — "Deterring" sits beside "keeping animals away," and the two are joined by "and," so they carry the same idea.
2. `Test the options` — "Discourage" matches that idea. "Encourage" is the opposite, and "observe" has nothing to do with keeping animals out.

### inference の例

`explanation`:

> The bins are full and donations are weekdays only, and the woman offers her Thursday off, so the man cannot go himself on a weekday.

`walkthrough`:

1. `Add the two facts` — Weekday-only donations collide with the man's job, and the supermarket bins were full.
2. `Read the offer` — The woman's Thursday off is presented as the solution, which means the man cannot use that day.
3. `Cut the overreach` — Nothing says he has already given the clothes away; C goes one step too far.

### insertSentence の例

`explanation`:

> "These findings" must follow the sentence that lists the findings, which places it after the third result at C.

`walkthrough`:

1. `Follow the pointer` — "These findings" is plural, so the sentence before it must name more than one finding.
2. `Compare B and C` — B also contains "findings," but it describes only one result. C closes a list of three.

---

## 3. `background` は「試験に出ない余談」

`background` は折りたたみで表示される。開く価値がある1文目にする。3つの型から1つ選ぶ。

- **起源**: 眼鏡は13世紀イタリアで生まれ、当初は耳にかけず手で持っていた
- **数字・比較**: タコには心臓が3つあり、血は青い
- **現在とのつながり**: 都市のヒートアイランドはエアコンの排熱でさらに悪化する

```json
"background": {
  "title": "A swimming furnace",
  "text": "Sea otters often float on their backs and hold hands while they sleep, so the group does not drift apart. Their fur has far more hairs per square inch than a human head."
}
```

**ルール**

- `title` は任意。付けるなら2〜5語の名詞句（`A swimming furnace` / `Why the bins fill up`）
- `text` は2〜3文・25〜60語。1つの段落にする
- 本文に書かれていない事実を1つ以上入れる。本文の言い換えにしない
- 一般的で検証可能な事実だけを書く。年号・統計・人名をうろ覚えで作らない
- **答えを含めない**。正解の語そのものも、その言い換えも書かない
- 専門語を増やさない。B1〜B2 の語彙で書く
- 暗い話題（災害・病気・絶滅）では、恐怖ではなく視点のおもしろさで締める
- Daily Life では、日本の学習者が知らない習慣を優先する（lease deposit, tip, donation center, co-op board, HOA）

**例**

Daily Life（図書館の改修）:

```json
"background": {
  "title": "More than books",
  "text": "Many US public libraries lend tools, museum passes, and even seeds. A renovation usually moves those services to a branch instead of suspending them."
}
```

Listening（寄付センター）:

```json
"background": {
  "title": "Why the bins overflow",
  "text": "US charity shops often close before residents get home from work, so the bins outside supermarkets fill up fast. Some towns fine people who leave bags beside a full bin."
}
```

**やってはいけない背景知識**

- 本文の要約（それは `context` の仕事）
- 正解のヒントになる事実（読む前に答えが見える）
- 「勉強になる豆知識」の押しつけ（`You should remember that ...`）
- 不確かな数字（`about 70% of ...` を根拠なく書く）

---

## 4. Complete the Words の解説

設問がないので、ファイル直下に3つ、各空欄に1つ置く。

| フィールド | 役割 | 長さ |
| --- | --- | --- |
| `context` | 段落が何について、どう進むか | 1〜2文・15〜30語 |
| `walkthrough` | 2回に分けて解く手順 | 2〜3段・合計40〜70語 |
| `items[].explanation` | その空欄がなぜその語か | 各25〜45語 |
| `background` | 話題の余談 | 2〜3文・25〜60語 |

`items` の `index` / `hint` / `answer` は `fill-blanks.py` の出力のまま触らない。`explanation` だけを後から足す。

```json
"context": "The paragraph explains how bats navigate and hunt in darkness using echoes of their own high calls.",
"walkthrough": [
  {
    "label": "First pass",
    "text": "Fill the short function words first: pronouns, articles, and prepositions. Grammar decides them, not the topic."
  },
  {
    "label": "Second pass",
    "text": "For the remaining blanks, name the part of speech the sentence needs, then pick the word that fits both the hint and the meaning."
  }
],
"items": [
  {
    "index": 0,
    "hint": "th",
    "answer": "they",
    "explanation": "The subject of \"make\" is \"bats,\" so the pronoun must be plural. \"They\" also keeps both clauses about the same animals. \"The\" fits the hint but would leave \"make\" without a subject."
  }
]
```

各空欄の `explanation` は3点を入れる。

1. その位置に来る品詞・形（名詞 / 動詞 / 形容詞、単数 / 複数、時制）
2. hint と文脈から、なぜその語になるか
3. hint に合うが文法・意味で落ちる別の語を1つ

Magoosh の "Did you write forms?" のように、受験者が実際に書きがちな別解を名指しすると効く。

**やらないこと**

- 空欄の語をそのまま繰り返すだけ（`The answer is "they."`）
- 音や綴りだけの説明（`It starts with t-h.`）
- 10個のうち一部を空ける、`TODO` を残す
- `items` の `hint` / `answer` を手で直す

---

## 5. 文体

- 説明も背景知識も英語。問題JSONの他のフィールドと同じ言語にする
- 引用は `"..."` で囲み、原文の語を変えない
- 1文は20語以内。関係代名詞を重ねない
- 受験者に話しかけない（`you` を使わない）。必要なら `a test taker` / `the reader` か無人称
- 選択肢の記号（A〜D）を使ってよいが、`correctIndex` と必ず一致させる
- 「正解はBです」だけで終わらせない。なぜBかを先に書く

---

## 6. 自己チェック

- [ ] `explanation` が20〜35語で、正解の根拠を言い切っている
- [ ] `walkthrough` が2〜4段・合計50〜90語で、根拠→橋渡し→罠の切断が揃っている
- [ ] `walkthrough` の各段が15〜30語で、`label` が段の役割を示している
- [ ] `background.text` が25〜60語で、本文にない事実を1つ含む
- [ ] `background` に正解の語・答えそのものが入っていない
- [ ] 不確かな年号・統計・固有名詞を書いていない
- [ ] Complete the Words: `context` が1〜2文、`walkthrough` が2〜3段
- [ ] Complete the Words: `items[].explanation` が10個すべてにあり、各25語以上
- [ ] 1設問あたり `explanation` + `walkthrough` が125語を超えていない
