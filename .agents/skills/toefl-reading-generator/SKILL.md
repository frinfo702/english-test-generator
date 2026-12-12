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
- `../english-question-generator/references/explanation-and-background.md` を先に読む
- 生成対象タスクの既存サンプルを `public/questions/toefl/reading/` で確認する

## タスク一覧

| タスク                | 保存先                                           | パッセージの長さ | 設問数                       |
| --------------------- | ------------------------------------------------ | ---------------- | ---------------------------- |
| Complete the Words    | `public/questions/toefl/reading/complete-words/` | 65-100 words     | 1パッセージにつき10 blanks   |
| Read in Daily Life    | `public/questions/toefl/reading/daily-life/`     | 30-180 words     | 1 text × 2〜3 questions      |
| Read Academic Passage | `public/questions/toefl/reading/academic/`       | 160-250 words    | 1 passage × 5 questions      |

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
- **解説**: `items` を確定したあとに書く。`context`（1〜2文・15〜30語）、`walkthrough`（2〜3段・合計40〜70語）、`background`（`{title?, text}`・text 25〜60語）。各 `items[].explanation`（10個・各25〜45語）は「品詞・形 → hint と文脈でなぜその語か → hint に合うが落ちる別の語」の3点。`items` の `hint` / `answer` は触らない（`fill-blanks.py` を再実行しても、answer が変わらなければ explanation は残る）

### Read in Daily Life

実問題21問の観察に基づく。

**テキスト**

- 1本ずつ作る。短い（30〜70語・2問）か長い（100〜180語・3問）のどちらかに寄せる。語数は From / To / Subject 行と署名を含めた全部で数える（テストと同じ）。短い方は3〜4文で用件が1つ、長い方は用件1つに条件・期限・手順・例外が付く
- 種類の割合: **email が約6割**、message exchange / live chat が約2割、残りが advertisement・ニュース記事・ヒント集（tips）。迷ったら email にする
- **email**: `Subject:` 行だけのことが多い（社内一斉連絡は From / To / Subject）。「Dear Ms. Chen,」→ 本文 → 「Regards, / Best, / Best regards,」→ 差出人のフルネーム。用件は予約・登録・配送の確認、休暇承認、メンテナンスや閉鎖の連絡、イベントのリマインダー、友人への予定変更。仕事と生活の半々
- **message exchange / live chat**: 2〜3人、4〜7発言、各発言1〜3文。名前と時刻（9:05 A.M.）か役職名（Marketing Manager / Sales Director）。誰かが問題を出し、別の人が情報を足し、最後に誰が何をするかが決まる（担当を分ける、妥協案、確認して折り返す）
- **advertisement**: 見出し1行＋短い行3〜4本（開始日、対象・レベル、時間帯、申込期限と URL）。`notice` レイアウト
- **ニュース記事**: 見出し、媒体名と日付（The Riverside Gazette, May 12）、5〜8文。何が変わるか → 理由 → 関係者の発言の引用 → 費用・人手の出どころ → 付随する変更。`document` レイアウト
- **tips**: 見出し＋命令文4行（Avoid … / Keep … / Finish … / Turn off …）。それぞれに時刻・数値が付く
- 具体値を必ず入れる: 曜日付きの日付（Thursday, September 21）、時刻（7:00 P.M.）、期間（July 14 through July 25）、住所、金額（$40.00 per hour）、人数（a party of ten）。名前は国際的に混ぜる（Adeyemi, Al-Hassan, Petrova, Nakamura, Ahmed）
- 語彙は日常語〜ビジネスの定型句（kindly verify, at no extra charge, bring into compliance, feel free to reach out）。難しさは読み取り方で出す

**設問**

21問の内訳: detail 11、inference 7、purpose 2、vocabulary 1。「What type of business …?」のような発信者当ては出ていない。

- **detail（`factual`）**: What will Mr. Park do during …? / Where are … being distributed? / What must employees do to …? / What information does the email ask … to provide? / What additional service …?
  - 正解は本文の言い換え（comfortable clothing → Easy-fitting attire、part-time hires → part-time workers）
  - **誤答3つは、同じテキストにある別の本当の情報を、違う人・違う目的・違う時に結び付けたもの**にする。これが一番多い型。例: 休暇の代理を問われて、本人の仕事（Complete the project reports）、差出人（Report to Sophie Laurent）、休暇の最終日（Work through July 25）。許可証の受け取り場所を問われて、来客用の受付（the front desk near the east entrance）、登録の手段（the employee portal）、差出人の机
  - 短いテキストで別の本当の情報が3つ足りないときは、足りない分だけ本文の語を使ったもっともらしい作り話でよい（本文に根拠がないことが確かめられるもの）
  - 「forgot to mention」型: 正解は I forgot to mention … の直後。誤答に **As you know, …** で示した既知の情報を入れる
- **inference（`inference`）**: What is implied / indicated / suggested about X? / What can be inferred about X? / What may Ms. Lee have trouble doing? / It can be inferred that Mr. Lopez's apartment …（文を完成させる形。選択肢は小文字で始まる述部）
  - 正解は本文の1か所から**1歩だけ**進めた結論: available online → 添付されていない、parking may be limited → 駐車に困るかもしれない、bring your unit into compliance → 今は基準を満たしていない、IT usually takes a week + 予備のモニターがある → IT では間に合わない、that café you mentioned → 以前に店の話をした
  - 誤答は、本文に出た人や物を使うが根拠がないもの（差出人が書いた、任意である）、本文と矛盾するもの（予備のモニターがない）、もっともらしい一般論（すべての申請に上司の承認が要る）
  - chat では、複数の発言を合わせて初めてわかる問いを1問入れる（誰が何を担当し、そのあと一緒に何をするか）。根拠が2発言にまたがっても、推論は1歩にとどめる
  - chat の発言引用型: At 4:13 P.M., what does Mr. Tanaka imply when he writes, "…"? 引用は代名詞や省略を含む短い一言にし、前の発言を読まないと意味が決まらないようにする
- **purpose（`purpose`）**: What is the main purpose of the email? 正解は件名と第1文から決まる（To confirm a change of address）。誤答は本文の後半の語を別の働きにすり替える（enjoy your new laptop → To recommend a product、seminar on marketing → To announce a seminar）
- **vocabulary（`vocabulary`）**: The word "X" in the passage is closest in meaning to。つなぎ語も出る（Moreover → Furthermore。誤答は Finally / Otherwise / However）

**選択肢**

- 短い句で、4つの文型をそろえる（全部 By + -ing、全部 To + 動詞、全部 That she …、全部名詞句）。文末のピリオドは付けても付けなくてもよいが、4つでそろえる
- 正解の位置を問題ごとに散らす
- **解説**: 各設問に `explanation`（20〜35語）と `walkthrough`（2〜4段・合計50〜90語）。detail は最も紛らわしい誤答が本文のどの別情報をどう結び付けたかを `walkthrough` の最後で切る（例: 休暇の代理を問われて「本人の仕事」を選ばせる）。inference は根拠2つ→1歩を段にする
- **背景知識**: 各設問に `background`（`{title?, text}`・text 25〜60語）。日本の学習者が知らない習慣（lease deposit, tip, donation center, co-op board, HOA）を優先し、本文にない事実を入れる

### Read an Academic Passage

実問題20本の観察に基づく。

**パッセージ**

- 160〜250語（中心200〜230）。3段落が基本で、まれに4段落。タイトルは名詞句（The Silk Road / Vanishing Honeybees / Nudge Theory in Behavioral Economics）
- 段落の流れ: ①定義・現象の提示（「X is …」、または「X has long been considered …, but recent research suggests …」）→ ②仕組み・研究・具体例 → ③含意・課題・今後（Researchers continue to … / However, … remains challenging / … continues to be studied）
- 中身を具体的にする: 数字（27%, 69 percent, 2.6 million years ago, 200 meters）、固有名詞（Harvard University, Olduvai Gorge, the Fertile Crescent）、具体例を2〜3個並べた列挙（memory, attention, and decision-making）
- 専門語はその場で言い換える: 同格（neonicotinoids, a class of pesticides）、ダッシュ（chemosynthesis—a process where …）、known as（granular ice known as firn）
- 語彙は B2〜C1 の学術語（facilitate, arduous, exacerbate, mitigate, elusive, prevalent, imperceptible）。ヘッジ（may, might, likely, is believed to, suggests）と談話標識（However, Moreover, For instance, Consequently, In contrast, Despite …）を多めに使う
- 話題: 人類史・考古学、歴史、心理学・脳科学、生物・生態、地学・環境、天文、経済、技術、芸術。背景知識なしで解けること
- **背景知識**: 各設問に `background`（`{title?, text}`・text 25〜60語）。パッセージの概念の起源・数字・現在とのつながりから1つ選び、本文にない事実を入れる。5問で同じ話を繰り返さず、設問ごとに違う角度を選ぶ。正解の語は書かない

`public/questions/toefl/reading/academic/` の既存データ（20261007-*）は旧方針で作ったもので mainIdea を含み、insertSentence がない。形式の参考にだけ使い、設問構成はこの節に従う。

**設問（1パッセージ5問。本文の順に並べ、insertSentence は最後）**

20問で見えた割合: vocabulary 5、detail 4、rhetoricalPurpose 4、insertSentence 4、negativeFactual 2、inference 2、mainIdea 0。mainIdea は作らない。

- **vocabulary**: 「The word "X" in the passage is closest in meaning to」。X は B2〜C1 の語（harsh, rudimentary, chronic, deterring）で、正解はやさしい同義語（challenging, basic, long-term, discouraging）。誤答は同じ品詞・語形で、**その文に入れても意味が通り、話題にも合う語**にする（deep sea の harsh → lightless / distant / strange、chronic pain → intense / moderate / growing）。本文の他の箇所を読めば当てはまる語なら、なお良い
- **detail**: 「How do …? / What … ? / Why is X considered …?」。正解は本文の言い換えで、同じ語をそのまま使わない（low-frequency rumbles → rumbling sounds、hidden by the Sun's glare → usually not visible）。誤答は、本文の同じ段落に出てくる別の要素（magnetic activity, its changing structure）や、本文と逆の内容
- **rhetoricalPurpose**: 「Why does the author mention "X"? / In paragraph 3, why does the author mention X?」。選択肢はすべて「To + 動詞」。正解はその語句が段落の主張の中で果たす役割（To show the universal nature of …、To illustrate a difficulty associated with …、To explain what led astronomers to propose …）。誤答は本文の語を流用して関係を取り違えたもの、または本文と逆（To suggest that circadian rhythms are unique to humans ← 本文は not unique）
- **negativeFactual**: 「Which of the following is NOT mentioned as …? / All of the following are mentioned … EXCEPT:」。3つは本文の1文の列挙を言い換えたもの。正解は話題としてはもっともらしいが本文にないもの（glaciers → generating hydroelectric power）か、**本文に出てくるが別の文脈の語**（sleep deprivation の効果を問い、正解は別の実験に出た napping）
- **inference**: 「What can be inferred from the passage about X? / What is suggested in the passage about X?」。正解は本文から控えめに一般化したもの（Trade networks served as pathways for the transmission of religious ideas）。誤答は言い過ぎ（every, always, dominant, mainly）、方向の逆転（India → China を China → India に）、例を本質と取り違えたもの（It is mostly used in cafeterias）
- **insertSentence**: 本文の1段落（通常は最終段落）の文と文の間に ■ を4つ置く。最初の ■ はその段落の第1文の後、最後の ■ は段落末。stem は「Where would the following sentence best fit in paragraph N? "…"」、options は `"■ (A)"`〜`"■ (D)"`
  - 挿入文は**直前の文を指す語で始める**: These findings all demonstrate … / As a result, … / Without such intervention, … / … in this way. 指す先が正解位置の直前にしかないようにする
  - 正解は段落末（D）の締めの一般化が多い（4問中3問）。偏らないように B・C も作る
  - 誤答の位置には、挿入文と同じ語を含む文を置いて誘う（cooperation を含む文の後など）

**選択肢の共通ルール**

- 4つの長さと文型をそろえる（全部「It + 動詞 …」、全部「To + 動詞 …」、全部名詞句）
- 正解の位置を問題ごとに散らす
- explanation は正解の核心を1〜2文（20〜35語）。根拠→橋渡し→罠の切断の手順は `walkthrough` に分ける

## 解説と背景知識

書き方は `../english-question-generator/references/explanation-and-background.md`。全タスク共通で、各設問に次の3つを入れる。

- `explanation`（20〜35語）: 正解の核心を1〜2文で言い切る
- `walkthrough`（2〜4段・合計50〜90語）: `{label?, text}` の配列。根拠→橋渡し→罠の切断の順
- `background`（`{title?, text}`・text 25〜60語）: 折りたたみで見せる余談。本文にない事実を1つ入れ、正解の語は書かない
- Complete the Words: 設問がないので、ファイル直下に `context`（1〜2文）と `walkthrough`（2〜3段）と `background`、各空欄に `items[].explanation`（10個・各25〜45語）

`explanation` と `walkthrough` は役割を分ける。前者は結論、後者は道。同じ文を繰り返さない。

## 自己チェック（保存前に必ず確認）

- [ ] Complete the Words: items は `fill-blanks.py` の出力のまま（手で直していない）／最後の文に空欄がない
- [ ] Complete the Words: hint から考えられる別の語を各空欄で1つ以上挙げ、文法・文脈で排除できる。2つ以上の正解が残る空欄がない
- [ ] Complete the Words: 易・難のどちらを狙ったかが、機能語の数と語彙レベルに出ている
- [ ] Daily Life: 語数と設問数の組（30〜70語→2問、100〜180語→3問）が合っている
- [ ] Daily Life: detail の誤答3つが、どれも同じテキストにある別の情報になっている
- [ ] Daily Life: inference の正解が、本文の1か所から1歩で言える
- [ ] Academic: mainIdea がない／5問で4種類以上／本文の順に並んでいる
- [ ] Academic: vocabulary の誤答3つが、どれもその文に入れて意味が通る
- [ ] Academic: insertSentence の挿入文が指す語句が、正解の ■ の直前の文にしかない
- [ ] 正解の根拠が本文中に1か所で特定でき、distractor が本文の語を流用している（vocabulary は除く。誤答はその文に入る語であればよい）
- [ ] 各設問の explanation が20〜35語で、正解の核心を言い切っている
- [ ] 各設問の walkthrough が2〜4段・合計50〜90語で、根拠→橋渡し→罠の切断を含む
- [ ] 各設問の background が `{title?, text}` で、text が25〜60語、本文にない事実を含み、正解の語を含まない
- [ ] Complete the Words: context が1〜2文、walkthrough が2〜3段、items[].explanation が10個・各25語以上
- [ ] `npx vitest run src/lib/toefl-reading` が通る

## 実行手順

1. `scripts/make-question.sh <task>` または `scripts/generate-template.py <task>` で雛形JSONを作成
   - `generate-template.py` はスキル内の `scripts/` に同梱されているPythonスクリプト
   - 使用例: `python3 .agents/skills/toefl-reading-generator/scripts/generate-template.py daily-life`
2. `TODO` を本番問題に置換（Complete the Words は paragraph だけ書き、`python3 .agents/skills/toefl-reading-generator/scripts/fill-blanks.py <json>` で items を埋める）
3. 解説と背景知識を書く。設問は `explanation` / `walkthrough` / `background`。Complete the Words は items 確定後に `context` / `walkthrough` / `items[].explanation` / `background`
4. JSON構造を `question-schemas.md` と照合
5. 保存先パスを報告
