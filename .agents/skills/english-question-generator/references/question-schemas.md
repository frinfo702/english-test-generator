# 問題JSON スキーマ & 保存先

問題JSONは `public/questions/<exam>/<section>/<task>/` に配置する。
各ディレクトリに問題ファイルと、自動生成される `index.json` を置く。

## ファイル名 = 問題ID

- 新規ファイルは `<YYYYMMDD>-<slug>.json`（例: `20261007-library-hours.json`）。slug は英小文字・数字・ハイフンのみ。
- ファイル名（`.json` を除いた部分）が問題IDになり、学習履歴や音声ディレクトリから参照される。**作成後にリネームしない。削除した名前を再利用しない。**
- 既存の `001.json` などはそのまま有効なIDとして扱う。連番に揃える必要はない。
- `index.json` は Vite（`npm run dev` / `npm run build`）がディレクトリ内容から自動生成するので、手で編集しない。

## 解説と背景知識

各設問の `explanation` / `walkthrough` / `background`、Complete the Words の `context` / `walkthrough` / `items[].explanation` の書き方は `explanation-and-background.md` が正。長さ・例・自己チェックはそちらに従う。

---

## ディレクトリ対応表

| タスク                                   | 保存先パス                                       | 音声時間  | 1音声あたりの設問数 |
| ---------------------------------------- | ------------------------------------------------ | --------- | ------------------- |
| TOEFL Reading: Complete the Words        | `public/questions/toefl/reading/complete-words/` | —         | —                   |
| TOEFL Reading: Read in Daily Life        | `public/questions/toefl/reading/daily-life/`     | —         | —                   |
| TOEFL Reading: Read Academic Passage     | `public/questions/toefl/reading/academic/`       | —         | —                   |
| TOEFL Writing: Build a Sentence          | `public/questions/toefl/writing/build-sentence/` | —         | —                   |
| TOEFL Writing: Write an Email            | `public/questions/toefl/writing/email/`          | —         | —                   |
| TOEFL Writing: Write Academic Discussion | `public/questions/toefl/writing/discussion/`     | —         | —                   |
| TOEFL Speaking: Listen and Repeat        | `public/questions/toefl/speaking/listen-repeat/` | —         | —                   |
| TOEFL Speaking: Take an Interview        | `public/questions/toefl/speaking/interview/`     | —         | —                   |
| TOEFL Listening: Choose a Response       | `public/questions/toefl/listening/response/`     | 2〜4秒    | 1                   |
| TOEFL Listening: Conversation            | `public/questions/toefl/listening/conversation/` | 20〜40秒  | 2                   |
| TOEFL Listening: Announcement            | `public/questions/toefl/listening/announcement/` | 20〜40秒  | 2                   |
| TOEFL Listening: Academic Talk           | `public/questions/toefl/listening/lecture/`      | 45〜120秒 | 4                   |
| TOEIC Part 2                             | `public/questions/toeic/part2/`                  | —         | —                   |
| TOEIC Part 3                             | `public/questions/toeic/part3/`                  | —         | —                   |
| TOEIC Part 4                             | `public/questions/toeic/part4/`                  | —         | —                   |
| TOEIC Part 5                             | `public/questions/toeic/part5/`                  | —         | —                   |
| TOEIC Part 6                             | `public/questions/toeic/part6/`                  | —         | —                   |
| TOEIC Part 7                             | `public/questions/toeic/part7/`                  | —         | —                   |
| Dictation                                | `public/questions/dictation/`                    | 3〜8秒    | 1                   |

---

## TOEFL Reading: Read in Daily Life

everyday text（実用文）1本に2〜3問の設問を付ける（1ファイル＝1テキスト）。

```json
{
  "texts": [
    {
      "id": "t1",
      "textType": "email",
      "content": "From: Student Services\nTo: All Students\nSubject: Library Hours Change\n\nThe main library will be closed for renovation from March 15 to March 22. The Science Library on the north campus will be open 7 AM to midnight.",
      "questions": [
        {
          "id": "q1",
          "stem": "Why is the main library closing?",
          "options": [
            "A. It is being expanded.",
            "B. It is undergoing renovation.",
            "C. It is switching to digital-only access.",
            "D. It is being relocated."
          ],
          "correctIndex": 1,
          "type": "factual",
          "explanation": "The email says the closure is \"for renovation,\" which matches undergoing renovation. The other options name changes the email never mentions.",
          "walkthrough": [
            {
              "label": "Find the word",
              "text": "The email gives the reason in one phrase: the library will be closed \"for renovation.\""
            },
            {
              "label": "Match the paraphrase",
              "text": "\"Undergoing renovation\" says the same thing in different words. Expansion, digital-only access, and relocation are not in the text."
            },
            {
              "label": "Check the date",
              "text": "The March 15-22 closure is temporary, so it does not support a permanent change such as relocation."
            }
          ],
          "background": {
            "title": "More than books",
            "text": "Many US public libraries lend tools, museum passes, and even seeds. A building project usually moves those services to a branch instead of suspending them."
          }
        },
        {
          "id": "q2",
          "stem": "What can be inferred about students during the closure?",
          "options": [
            "A. They will have no access to library materials.",
            "B. They must visit the north campus for all services.",
            "C. They can still access library resources online.",
            "D. They need special permission to use the Science Library."
          ],
          "correctIndex": 2,
          "type": "inference",
          "explanation": "The email says resources are available \"digitally through the student portal,\" so students can still reach them online during the closure.",
          "walkthrough": [
            {
              "label": "Locate the line",
              "text": "The second sentence names the alternative: resources are available \"digitally through the student portal.\""
            },
            {
              "label": "Take one step",
              "text": "If the resources are online, students do not lose access during the closure. C states exactly that."
            },
            {
              "label": "Reject the extremes",
              "text": "A says no access at all, and B says every service moves north. Both go beyond what the email says."
            }
          ],
          "background": {
            "title": "One login",
            "text": "US campus libraries often lend laptops, chargers, and headphones for the semester. Some also run a 24-hour study space in a nearby building."
          }
        }
      ]
    }
  ]
}
```

**フィールド仕様:**

- 1ファイル = 1テキスト（`texts` は要素1つ）。アプリ側で2本を組み合わせてモジュールにする
- `textType`: 実問題21問では email が約6割、message exchange / live chat が約2割、advertisement・news article・tips が残り。ほかに notice, social media post, sign, menu, schedule, form, receipt も使える。画面上部の「Read an email.」などの指示文は `layout` と `textType` から作られる
- 各設問に `explanation`（20〜35語）、`walkthrough`（2〜4段・`{label?, text}`）、`background`（`{title?, text}`・text 25〜60語）を置く。`background` は本文にない事実を1つ入れ、正解の語は書かない。日本の学習者が知らない習慣（lease deposit, tip, donation center, co-op board）を優先する。書き方は `explanation-and-background.md`
- `layout`（表示レイアウト。省略時は `textType` から推定）:
  - `"email"`: `content` を `From:` / `To:` / `Subject:` 行 → 空行 → 本文 の形で書く。ヘッダーが枠付きボックスで表示される
  - `"chat"`: スマホ画面の吹き出し。`content` の代わりに `messages: [{ "sender", "time", "text" }]`（2〜3人、最初の発言者が右寄せ）
  - `"live-chat"`: 「Live Chat」パネル。`messages` を使う。`title` で見出しを変更可（既定 `"Live Chat"`）
  - `"notice"`: announcement / advertisement / poster / sign 用の角丸枠。`title` が見出し、`content` は `\n` 区切りの短い行（12語以下の行だけなら中央揃え）。任意で `icon`: `"globe"` / `"megaphone"` / `"calendar"` / `"info"` / `"tag"`
  - `"document"`: その他（schedule, menu, form, receipt, online post など）
- chat / live-chat の設問は「At 9:03 A.M., what does Mr. X imply when he writes, "..."?」のように時刻と発言を引用する形式も使う
- `type`（設問種別）: `"factual"` / `"inference"` / `"purpose"` / `"vocabulary"`
- `correctIndex`: 0始まり（A=0, B=1, C=2, D=3）
- **長さと設問数は対で決める（本番準拠）**:
  - 短いテキスト 30〜70語 → 2問
  - 長いテキスト 100〜180語 → 3問
  - 1モジュール = 短1本 + 長1本 = 5問
- 難易度: CEFR A2〜B2 が中心（spec 上は A1〜C1）。語彙は日常語。難しさは「読み取り方」で出す
- 選択肢は4択

---

## TOEFL Reading: Read Academic Passage

学術的な説明文1本＋5設問。

```json
{
  "title": "The Formation of Coral Reefs",
  "passage": "Coral reefs are among the most biologically diverse ecosystems on Earth. These structures are built by tiny marine animals called coral polyps, which secrete calcium carbonate to form hard skeletons...",
  "questions": [
    {
      "id": "q1",
      "type": "vocabulary",
      "stem": "The word 'secrete' in paragraph 1 is closest in meaning to:",
      "options": [
        "A. dissolve",
        "B. produce and release",
        "C. absorb",
        "D. conceal"
      ],
      "correctIndex": 1,
      "explanation": "In context, \"secrete\" describes polyps building hard skeletons, so it means to produce and release a substance.",
      "walkthrough": [
        {
          "label": "Read the context",
          "text": "The polyp \"secretes calcium carbonate to form hard skeletons.\" The material is produced and left behind, which rules out taking something in."
        },
        {
          "label": "Test the options",
          "text": "\"Produce and release\" matches that action. \"Dissolve\" and \"absorb\" move the wrong way, and \"conceal\" means to hide."
        }
      ],
      "background": {
        "title": "Animal architects",
        "text": "Coral polyps are tiny animals related to jellyfish. At night they open a ring of tentacles to catch plankton, and the reef becomes a busy feeding ground."
      }
    },
    {
      "id": "q2",
      "type": "detail",
      "stem": "What distinguishes a barrier reef from a fringing reef?",
      "options": [
        "A. Its circular shape",
        "B. Its separation from land by a lagoon",
        "C. Its location in deep water",
        "D. Its larger size"
      ],
      "correctIndex": 1,
      "explanation": "The passage defines barrier reefs as those \"separated from land by lagoons,\" which is exactly B.",
      "walkthrough": [
        {
          "label": "Find the definition",
          "text": "Paragraph 1 contrasts the two reef types: barrier reefs are \"separated from land by lagoons.\""
        },
        {
          "label": "Match the wording",
          "text": "B repeats that separation. Shape, depth, and size are not offered as the distinguishing feature."
        }
      ],
      "background": {
        "title": "Three reef types",
        "text": "Reefs are usually classed as fringing, barrier, or atoll. The classes depend on the reef's position relative to the coast and on how the reef grows over time."
      }
    }
  ]
}
```

**フィールド仕様:**

- `type`（設問種別）: `"vocabulary"`（closest in meaning）/ `"detail"` / `"rhetoricalPurpose"`（Why does the author mention X?）/ `"insertSentence"`（文挿入）/ `"negativeFactual"`（NOT / EXCEPT）/ `"inference"`。`"mainIdea"` は旧データ用で、実問題20問に1問もないので新規では作らない
- `correctIndex`: 0始まり、4択、単一正解
- パッセージ: 160〜250語（■ は数えない）、3段落（まれに4段落、`\n\n` 区切り）、タイトル付き
- 各設問に `walkthrough`（2〜4段・`{label?, text}`）と `background`（`{title?, text}`・text 25〜60語）を置く。`background` はパッセージの概念の起源・数字・現在とのつながりから1つ選び、本文にない事実を入れる。正解の語は書かない
- 設問数: 5問固定。本文の順に並べ、insertSentence は最後に置く
- 書き方と誤答の作り方は `toefl-reading-generator` スキルを参照

**insertSentence:**

- `passage` の1段落にだけ `■` を4つ書く（文末の後に `■ `）。画面ではこの設問を表示している間だけ「■ (A)」〜「■ (D)」と表示され、他の設問では隠れる
- 1パッセージにつき最大1問。`stem` に挿入文を引用符付きで入れる。`options` は `["■ (A)", "■ (B)", "■ (C)", "■ (D)"]`

```json
{
  "id": "q5",
  "type": "insertSentence",
  "stem": "Where would the following sentence best fit in paragraph 3? \"These so-called urchin barrens could persist for decades, supporting only a fraction of the life that kelp forests once held.\"",
  "options": ["■ (A)", "■ (B)", "■ (C)", "■ (D)"],
  "correctIndex": 1,
  "explanation": "\"These so-called urchin barrens\" refers back to the \"barren seafloors\" in the sentence just before (B).",
  "walkthrough": [
    {
      "label": "Follow the pointer",
      "text": "\"These so-called urchin barrens\" needs a plural noun phrase just before it. Only B ends with \"barren seafloors.\""
    },
    {
      "label": "Check the fit",
      "text": "Placed at B, the sentence explains what the barren areas are called. At the other marks, \"these\" has no clear referent."
    }
  ],
  "background": {
    "title": "Underwater forests",
    "text": "Kelp forests shelter sea otters, fish, and urchins. When urchins lose their predators, they can strip a forest to bare rock."
  }
}
```

---

## TOEFL Reading: Complete the Words

段落内の単語の後半を表示時に伏せ、**hintの続きだけ**を入力させる（C-test形式）。

```json
{
  "paragraph": "Glaciers are large masses of ice that move slowly over land. They form in places where more snow falls in winter than melts in summer. Over many years, the snow is pressed into dense ice. As a glacier moves, it carves valleys and carries rocks over long distances. Today, many glaciers are shrinking because temperatures around the world are rising. Scientists study glaciers to learn how the climate has changed.",
  "context": "Glaciers are slow-moving masses of ice that reshape the land and preserve a record of past climate. The paragraph moves from how they form to how they change the land.",
  "walkthrough": [
    {
      "label": "First pass",
      "text": "Fill the grammar words first: pronouns, articles, and prepositions. Their form is decided by the sentence, not by the topic."
    },
    {
      "label": "Second pass",
      "text": "For the rest, name the part of speech and the agreement, then choose the word that fits both the hint and the meaning."
    }
  ],
  "background": {
    "title": "Frozen fresh water",
    "text": "Most of the world's fresh water is frozen in glaciers and ice sheets. The largest, in Antarctica, is more than four kilometers thick in places."
  },
  "items": [
    {
      "index": 0,
      "hint": "fo",
      "answer": "form",
      "explanation": "The subject \"They\" refers to glaciers, so the clause needs a plural present-tense verb. \"Form\" fits the hint and means \"come into being.\" \"For\" is a preposition and would leave the clause without a verb."
    },
    {
      "index": 1,
      "hint": "pla",
      "answer": "places",
      "explanation": "After \"in,\" the sentence needs a plural noun for locations. \"Places\" fits the hint and the idea that glaciers exist in specific regions. \"Plans\" is also plural, but glaciers do not form in plans."
    },
    {
      "index": 2,
      "hint": "mo",
      "answer": "more",
      "explanation": "The comparison \"more snow ... than melts\" needs a quantity word before \"snow.\" \"More\" fits the hint and pairs with \"than.\" \"Most\" would need \"of the\" and would change the comparison."
    },
    {
      "index": 3,
      "hint": "fa",
      "answer": "falls",
      "explanation": "The subject \"snow\" is uncountable, so the present-tense verb takes -s. \"Falls\" fits the hint and contrasts with \"melts\" in the same clause. \"Fell\" is past tense and breaks the present-tense description."
    },
    {
      "index": 4,
      "hint": "win",
      "answer": "winter",
      "explanation": "The pair \"winter ... summer\" names the two seasons being compared. \"Winter\" fits the hint and the snow-melting contrast. \"Wind\" is weather, but it does not pair with \"summer.\""
    },
    {
      "index": 5,
      "hint": "me",
      "answer": "melts",
      "explanation": "The subject is \"snow,\" so the present-tense verb takes -s. \"Melts\" fits the hint and completes the \"more ... than ...\" comparison. \"Melt\" would not agree with its subject."
    },
    {
      "index": 6,
      "hint": "sum",
      "answer": "summer",
      "explanation": "The comparison needs the second season after \"than.\" \"Summer\" fits the hint and contrasts with \"winter.\" \"Summit\" is a mountain top, not a season."
    },
    {
      "index": 7,
      "hint": "ma",
      "answer": "many",
      "explanation": "The phrase \"over many years\" needs a quantity word before the plural noun \"years.\" \"Many\" fits the hint. \"May\" is a modal and cannot modify \"years.\""
    },
    {
      "index": 8,
      "hint": "t",
      "answer": "the",
      "explanation": "The noun \"snow\" is specific here: it is the snow just mentioned. \"The\" fits the hint and marks that shared reference. \"To\" would turn the phrase into a prepositional one and break the clause."
    },
    {
      "index": 9,
      "hint": "i",
      "answer": "is",
      "explanation": "The subject \"snow\" is uncountable and singular, so the verb is \"is.\" \"Is\" fits the hint and carries the passive \"is pressed.\" \"In\" is a preposition and leaves the clause without a verb."
    }
  ]
}
```

**フィールド仕様:**

- `paragraph`: 元の全文。伏せ字や `_` は保存しない
- `context`: 1〜2文・15〜30語。段落が何について、どう進むか（Magoosh の "Determine the passage context" にあたる）
- `walkthrough`: 2〜3段・合計40〜70語。`{ "label", "text" }` の配列。解く手順（first pass / second pass）を書く
- `background`: `{ "title"?, "text" }`。`text` は2〜3文・25〜60語。段落の話題の余談で、本文にない事実を1つ入れる。正解の語は書かない
- `items[].explanation`: 各25〜45語。空欄ごとに「品詞・形 → hint と文脈でなぜその語か → hint に合うが落ちる別の語」を書く。`items` の `hint` / `answer` は触らない
- `items[].index`: 段落内の出現順（0始まり）
- `items[].answer`: 正解の完全な単語（句読点を含めない）
- `items[].hint` = `answer` の先頭 **floor(len/2) 文字**（例: of→o, the→t, and→a, each→ea, which→wh, moves→mo, places→pla, training→trai, increased→incr, flexibility→flexi）。UIでは hint が表示済みで、解答者は残り ceil(len/2) 文字を入力する
- `answer` は小文字の2文字以上の1語（`^[a-z]{2,}$`）

**空欄の配置（実問題20本で確認。`toefl-reading-generator/scripts/fill-blanks.py` が同じ規則で items を作る）:**

- 段落: 4〜6文、70〜100語
- **第1文は完全に表示**（トピック提示）
- 第2文以降、**各文の2語目から1語おき**に空欄化し、10個で止める。文の1語目は空欄にしない（文をまたぐと1語ずれる: `afford [them]. Their [frames]`）
- 空欄にできない語（文頭・大文字始まり・固有名詞・数字・ハイフン語・アポストロフィ語・1文字語）に当たったら、次の語を空欄にする（`Its [surface] is a [dry]`, `[takes] a bottom-up [approach]`）
- 10個は第2文と第3文（まれに第4文）に収まる。残りの文は空欄なし
- 書き方と難易度の指針は `toefl-reading-generator` スキルを参照

---

## TOEFL Writing: Write Academic Discussion

教授の問い＋学生2名の意見＋モデルアンサー。

```json
{
  "professorName": "Dr. Chen",
  "course": "education policy",
  "professorQuestion": "Technology is increasingly used in K-12 classrooms. Do you believe integrating technology into education primarily benefits or hinders student learning? Support your position with specific reasons and examples.",
  "student1": {
    "name": "Marcus",
    "response": "I strongly believe technology benefits student learning. Online resources give students access to information beyond any textbook."
  },
  "student2": {
    "name": "Aisha",
    "response": "While technology has benefits, I think it often hinders learning. Students are easily distracted by social media when devices are available."
  },
  "modelAnswer": "Both Marcus and Aisha raise valid points. However, I believe the impact depends on how technology is implemented...",
  "evaluationPoints": [
    "Acknowledges both perspectives before presenting your own view",
    "Adds a new angle not fully addressed by either student",
    "Provides a clear logical argument supported by reasoning",
    "Maintains academic tone and meets the 100-word minimum"
  ]
}
```

- `course`（任意）: 授業の科目名。画面では「Your professor is teaching a class on {course}.」と表示される
- `professorQuestion`: 70〜90語。背景2〜3文 → 問い（Should …? / Do you think …? / Which … more important, A or B? Why?）
- `student1` / `student2`: 各40〜60語。**反対の立場**で、それぞれ具体的理由を1つ持つ（受験者が第3の視点を足せる余地を残す）
- `modelAnswer`: 120〜150語。片方に触れつつ新しい理由・例を加える
- 本番は10分、"An effective response will contain at least 100 words"
- 採点観点（0〜5）: 議論への関連性と明確さ、理由・例の展開、構文の多様さと慣用的で正確な語彙、誤りの少なさ

---

## TOEFL Writing: Write an Email

状況設定＋送信先＋モデルアンサー。

```json
{
  "scenario": {
    "title": "Requesting an Extension on an Assignment",
    "description": "You are a student in Professor Martinez's Advanced Writing course. You have been ill for three days and cannot complete the research paper due this Friday.",
    "recipient": "Professor Martinez",
    "subject": "Request for an extension",
    "purpose": "Request a one-week extension on the research paper",
    "keyPoints": [
      "Explain your illness and its impact",
      "Specify how much additional time you need",
      "Offer to provide a doctor note if required"
    ]
  },
  "modelAnswer": "Dear Professor Martinez,\n\nI am writing to request...",
  "rubric": [
    {
      "criterion": "Content",
      "description": "Clearly explains the reason and includes all key points."
    }
  ]
}
```

- `keyPoints`: 画面では「Write an email to {recipient}. In your email, do the following.」の下に箇条書きで表示される。**本番は3つ固定**。定型の流れ:
  1. 状況・肯定的な点・背景を伝える（例: 楽しんだこと、参加した経緯）
  2. 問題・事情を説明する
  3. 依頼・質問・提案をする
- `description`: 2〜3文。相手との関係（教授・大家・店・クラブの代表・友人など）と出来事を書く。キャンパス外の日常場面も多い
- 本番は7分、語数指定なし（目安120〜150語）。`modelAnswer` もこの長さ
- 採点観点（0〜5）: 目的を果たす展開、構文の多様さと慣用表現、丁寧さ・レジスターなど社会的慣習、誤りの少なさ。問題文の語句の丸写しは減点対象なので、`keyPoints` は modelAnswer と同じ言い回しにしない
- `subject`（任意）: 解答欄上の Subject 行。省略時は `title` を表示する

---

## TOEFL Writing: Build a Sentence

相手の発話（`reference`）への返答文を、チャンクを並べて完成させる。**1ファイル＝1文**（`sentences` は要素1つ。下の例は3ファイル分を並べたもの）。

```json
{
  "sentences": [
    {
      "id": "s1",
      "reference": "I'm moving to a new apartment next month.",
      "chunks": ["found", "to help", "you", "have", "helping", "someone"],
      "correctOrder": [3, 2, 0, 5, 1],
      "suffix": "you pack",
      "fullSentence": "Have you found someone to help you pack?"
    },
    {
      "id": "s2",
      "reference": "Did the museum tour go well?",
      "prefix": "Yes, the woman",
      "chunks": ["the tour", "who", "was", "led", "really helpful"],
      "correctOrder": [1, 3, 0, 2, 4],
      "fullSentence": "Yes, the woman who led the tour was really helpful."
    },
    {
      "id": "s3",
      "reference": "What did the professor ask you after class?",
      "prefix": "She wanted to know",
      "chunks": ["I", "had", "the article", "whether", "finished", "did"],
      "correctOrder": [3, 0, 1, 4, 2],
      "fullSentence": "She wanted to know whether I had finished the article."
    }
  ]
}
```

**フィールド仕様:**

- `reference`: 相手の一言（日常会話の発話。話者ラベルは付けない）。質問・報告・感想・誘いなど
- `prefix`（任意）: 返答文の冒頭で既に表示されている語（例: `"She wanted to know"`, `"No, I"`, `"The"`）
- `suffix`（任意）: 返答文の末尾で既に表示されている語（例: `"yet"`, `"for the trip"`）。末尾の `.` / `?` は含めない
- `chunks`: シャッフル済みの配列（表示順）。UIでは小文字で表示される
- `correctOrder`: 正解に使う `chunks` のインデックス列。**含まれないチャンクは distractor** として最後まで選択肢に残る
- `fullSentence`: prefix・空欄部・suffix を合わせた完全な返答文。**末尾に `.` か `?` を必ず付ける**（画面の文末記号はここから取る）
- `prefix + correctOrder の順に並べた chunks + suffix` を空白でつないだもの ＝ `fullSentence` から末尾記号を除いたもの、が成り立つこと（大文字小文字は無視）

**本番の傾向（公式練習問題20問の観察）:**

- 返答が**疑問文**の問題が多い（あるテストで7/10、別のテストで0/10。1セットで4〜6問を目安に混ぜる）
- 全10問のうち約半数に `prefix` か `suffix` がある（文頭・文末どちらも出る）。残りは全部空欄
- チャンク数は **5〜7個**（distractor 含む）。2〜3語の**複数語チャンクを1〜3個**含める（`"to help"`, `"the tour"`, `"a later train"`, `"looked into"`）
- distractor は **0個か1個**。1セットで4〜6問に1個入れる。正解語の文法的な紛らわしい代替にする: was/were, already/yet, not/no, none/not, so/too, because, 余計な `it` / `do` / `did`, -ing と原形（`helping`）
- 狙う文法:
  - 間接疑問（Do you know if… / Can you tell me where… / I wonder why… ＝平叙文の語順）
  - 報告疑問・報告文（She wanted to know where… / He asked when to…）
  - do / will / have を使う直接疑問文（Did you… / Have you… / Will you need to…?）
  - 関係詞節（who led the tour / that was recommended by）
  - 否定（haven't … yet / have no interest in / didn't …）
  - 完了形、受動態、to不定詞、動名詞、find X to be Y
- 話題: 旅行、コンサート、買い物、試験、映画、料理、引っ越し、アルバイトなど日常の雑談。学術的な語彙は使わない
- 全体の長さ: 返答文 7〜13語。正解が一通りに決まること（別の語順でも文法的に成立しないか確認する）
- 1ファイル1文。下の配分（疑問文・prefix/suffix・distractor の割合）は、10ファイル単位で満たす

---

## TOEFL Speaking: Take an Interview

本番形式に合わせた research-study インタビュー。
1セット＝1テーマのオンライン面接。導入シナリオのあと、研究者が4問を連続で尋ねる。

```json
{
  "scenario": "You have volunteered for a research study about food preferences.\nYou will have a short online interview with a researcher. The researcher will ask you some questions.",
  "questions": [
    {
      "id": "q1",
      "type": "opening",
      "question": "Thank you for your participation. Today, I'd like to ask you some questions about your food preferences. First, in your opinion, what kinds of meals do people your age enjoy most? Are they traditional, modern, or something in between?",
      "modelAnswer": "I think people my age usually enjoy modern meals more than traditional ones, but many also like a mix. Fast food, delivery, and international dishes are popular because they are convenient and social. At the same time, some friends still prefer home-style food when they eat with family. So overall, I would say preferences sit somewhere in between.",
      "evaluationPoints": [
        "Addresses the question about people of a similar age",
        "Chooses traditional, modern, or in between",
        "Gives at least one reason or example",
        "Speaks clearly within the time limit"
      ]
    },
    {
      "id": "q2",
      "type": "personal",
      "question": "I see. And what kind of meals do you usually have on busy days—do you cook, eat out, or pick up something ready-made?",
      "modelAnswer": "On busy days I usually pick up something ready-made. I do not have much time to cook after class or work, so a sandwich, salad, or bento is practical. Sometimes I eat out with friends if we are already near a restaurant. I cook only when I have a free evening and want a proper meal.",
      "evaluationPoints": [
        "States a clear personal habit for busy days",
        "Chooses cook, eat out, ready-made, or a mix",
        "Explains why that choice fits a busy schedule",
        "Uses natural first-person language"
      ]
    },
    {
      "id": "q3",
      "type": "opinion",
      "question": "Interesting. Many people say that modern life has changed how we eat. Do you think people today have healthier eating habits than in the past? Why or why not?",
      "modelAnswer": "I do not think people today generally eat healthier than in the past. Modern life makes processed and fast food very easy to get, and busy schedules reduce home cooking. On the other hand, more people now know about nutrition and choose salads or plant-based options. Still, overall convenience often wins, so habits may be less healthy than before.",
      "evaluationPoints": [
        "Takes a clear yes/no position",
        "Connects the answer to modern life",
        "Supports the view with reasons",
        "May briefly acknowledge the other side"
      ]
    },
    {
      "id": "q4",
      "type": "closing",
      "question": "Good points. I just have one more question. Some people believe that preparing traditional meals at home is an important way to stay connected to one's culture. Do you agree, or do you think it's possible to connect with culture in other ways? Why?",
      "modelAnswer": "I partly agree, but I think culture can be kept alive in other ways too. Cooking traditional meals at home is powerful because food carries family stories and shared customs. However, people can also connect through festivals, language, music, and community events. So traditional cooking helps, but it is not the only way to stay connected to culture.",
      "evaluationPoints": [
        "Responds clearly to the agree/or-other-ways frame",
        "Gives a reason for the chosen position",
        "May mention food and alternative cultural practices",
        "Ends the interview response coherently"
      ]
    }
  ]
}
```

**フィールド仕様:**

- `scenario`（必須）: 受験者向け導入文（TTS で `scenario.mp3` 化。画面上は折りたたみ表示）。次の2文構成を基本とする
  1. `You have agreed to take part in a research study about {topic}.`（旧形式 `You have volunteered for…` も可）
  2. `You will have a short online interview with a researcher. The researcher will ask you some questions.`
- `questions`（必須）: 4問固定。同一 `scenario` のトピックに沿った一連の会話にする
- `type`: 出題順に対応するラベル
  - `"opening"` — Q1: 挨拶・導入のあと、同世代や一般論への質問
  - `"personal"` — Q2: 受験者本人の習慣・経験
  - `"opinion"` — Q3: 社会変化・価値観への意見（Why / Why not を含むことが多い）
  - `"closing"` — Q4: 「I just have one more question」などの締め＋ agree/disagree や二者択一
- `question`: **研究者が話す全文**を入れる。転換句（`Thank you for your participation.` / `I see.` / `Interesting.` / `Good points.` など）を含め、素のエッセイプロンプトにしない
- `modelAnswer`: 45秒程度で話せる自然な口頭回答
- `evaluationPoints`: 2〜4個

**出題ルール（本番寄せ）:**

- 1セット＝1トピック（本番例: urban life, exercise habits。ほかに food, travel, technology, free time, shopping, work）
- 準備時間なし、各45秒で回答
- 4問は「事実 → 好み・反応 → 一般論への賛否 → 社会・政策・技術の是非」と抽象度を上げる:
  - `opening`: 本人の事実・描写（Do you live in a city, a town, or a village? / Describe the exercise you usually do.）
  - `personal`: 好み・経験への反応＋理由（What do you like most about…? Why?）
  - `opinion`: 示された一般論への賛否（Some people say that… Do you agree? Why or why not?）
  - `closing`: 社会・政策・技術の問い（Should city governments…? / Are fitness apps a good way to…? Why or why not?）
- 各問は短い相づち（Great. / I see. / Interesting. / Good points.）＋前置き1〜2文＋問い。Q1だけ研究目的の導入を含める
- アカデミックな孤立エッセイ質問（"Describe a time when..." 単体）にはしない

---

## TOEFL Speaking: Listen and Repeat

1つの場面設定で、研修担当者（manager / trainer）の言葉を7文リピートする。`scripts/generate-audio.ts` で各文の音声を別途生成する。

```json
{
  "scenario": "You are working at the city aquarium. Your manager is showing you how to help visitors. Listen to the manager and repeat what the manager says. Repeat only once.",
  "sentences": [
    {
      "id": "s1",
      "text": "Welcome to the city aquarium.",
      "wordCount": 5
    },
    {
      "id": "s2",
      "text": "Please keep your bags with you at all times.",
      "wordCount": 9
    }
  ]
}
```

**フィールド仕様:**

- `scenario`: 最初に表示・読み上げる場面紹介。`You are working at …. Your {manager} is …. Listen to the {manager} and repeat what the {manager} says. Repeat only once.` の形。音声は `scenario.mp3`（研修担当者とは別のナレーターの声）
- `wordCount`: 単語数（空白区切り）
- 1ファイル＝1場面7文（`sentences` は要素7つ）
- 場面: 受験者が新人スタッフとして研修を受ける設定（動物園の来園者案内、図書館の貸出カウンター、美術館、ホテルのフロント、キャンパスツアー、ジム、カフェなど）。7文すべて同じ場面
- 内容: あいさつ、規則（Please don't…, You must…）、場所の案内（The gift shop is next to…）、手順・説明
- 長さ: 4〜6語から始め、最後は12〜15語。全体として長くなる（厳密な単調増加でなくてよい）
- 構文の進み方: 単文 → 複合動詞・前置詞句 → 従属節・関係詞節（…, which is…, if you…, before you…）→ 複雑な名詞句
- 縮約形（you'll, don't, it's）を自然に含める。数字・固有名詞は少なめにする

---

## TOEFL Listening 共通: 声とスピーカー画像

- `voices`: 役割ごとの xAI TTS 声ID（例: `{"Student": "eve", "Professor": "leo"}`）。`npm run generate-audio` はこの声で音声を作る。未指定で音声もまだ無いセットは、生成時に自動で配役して JSON に書き戻す。声の一覧は `src/lib/voiceMapping.ts`（API との差分は `npm run check-voices`）。
- `speaker`: `public/images/speakers/<id>.jpg` の人物画像。各画像の性別は `src/lib/speakerPhotos.ts`。Choose a Response は設問ごとに `questions[].speaker`。
- 制約（`src/lib/listeningVoices.test.ts` で検証）:
  - Conversation は話者2人で、男性の声と女性の声を1人ずつ。画像は男女ペア（`c1`〜`c4`）
  - その他のタスクは画像の性別 = 声の性別
  - 同じセット内で声を重複させない
- Academic Talk は `"subject"`（例: `"biology"`）も任意で指定でき、「Listen to a talk in a biology class.」と表示される。

---

## TOEFL Listening: Choose a Response

短い発言（4〜10語、約3秒）を聞き、最も適切な応答を4つの中から選ぶ。1ファイル＝1問。

```json
{
  "title": "Listen and Choose a Response — Bridge Repairs",
  "questions": [
    {
      "id": "q1",
      "context": "Asking about duration",
      "stem": "How long will the repairs on the bridge take?",
      "options": {
        "A": "It's about a mile long.",
        "B": "They haven't even started yet.",
        "C": "Since last Monday morning.",
        "D": "The city is paying for all of it."
      },
      "correct": "B",
      "explanation": "B answers indirectly: nobody can give a duration because the work has not started. A reuses \"long\" for length, and C answers since when.",
      "walkthrough": [
        {
          "label": "Read the question",
          "text": "\"How long\" asks for a duration, so a length, a starting point, or a cost cannot answer it."
        },
        {
          "label": "Test B",
          "text": "\"They haven't even started yet\" explains why no duration is available. It responds to the question by giving the reason it cannot be answered."
        },
        {
          "label": "Cut the traps",
          "text": "A reuses \"long\" for physical length, C answers \"since when,\" and D answers who pays."
        }
      ],
      "background": {
        "title": "Repairs on hold",
        "text": "In many US cities, bridge repairs are scheduled years in advance. A project can close lanes for months, and residents often hear the timeline through local news alerts."
      }
    }
  ],
  "audioSegments": [
    { "role": "Man", "text": "How long will the repairs on the bridge take?" }
  ]
}
```

**フィールド仕様:**

- `context`: 状況ラベル（例: "Asking about duration", "Making a suggestion"）。画面には出ない
- `questions[]`: `explanation`（20〜35語）、`walkthrough`（2〜4段・`{label?, text}`）、`background`（`{title?, text}`・text 25〜60語）を置く。`background` は慣用句や社会習慣の余談で、答えの語は書かない
- `questions[].options`: オブジェクト形式で `"A"`〜`"D"` の4択。旧データには3択もある
- `questions[].correct`: アルファベット文字列
- `audioSegments`: 発話1つ（応答は音声にしない）。`role` は `"Man"` / `"Woman"`（旧データは Student / Friend など）
- 発話は1文、4〜10語。wh-疑問を中心に、否定疑問・yes/no 疑問・提案・平叙文を混ぜる
- 正解は Yes / No で始めない。4問に3問は間接的な応答、4問に1問は質問で返す
- 誤答は発話の語の繰り返し、別の wh への答え、wh-疑問への Yes/No など。書き方は `toefl-listening-generator/SKILL.md`

---

## TOEFL Listening: Conversation

男女2人の短い日常会話（45〜100語）を聞き、2問に答える。

```json
{
  "title": "Bags for the Donation Center",
  "transcript": "Woman: Are you still taking those bags of old clothes to the donation center on Saturday?\nMan: That was the plan, but they've changed their hours. Donations are weekdays only, nine to five.\nWoman: That's awkward with your job. What about the clothing bins outside the supermarket?\nMan: I tried those last night. They were completely full.\nWoman: Well, I've got Thursday off. I could take them to the center for you.\nMan: Would you? That'd be brilliant. I'll leave them by my front door on Wednesday night.",
  "questions": [
    {
      "id": "q1",
      "stem": "When will the man leave the bags out for the woman?",
      "options": [
        "On Thursday morning",
        "On Wednesday evening",
        "On Saturday morning",
        "On Friday after work"
      ],
      "correctIndex": 1,
      "type": "detail",
      "explanation": "He says, \"I'll leave them by my front door on Wednesday night.\" Thursday is the woman's day off, not his.",
      "walkthrough": [
        {
          "label": "Find the promise",
          "text": "At the end, the man commits to a time: \"I'll leave them by my front door on Wednesday night.\""
        },
        {
          "label": "Check the other days",
          "text": "Saturday was the old plan, and Thursday belongs to the woman. Wednesday evening is the only time he names for himself."
        },
        {
          "label": "Cut the trap",
          "text": "\"On Thursday morning\" borrows the woman's day off, which is when she will collect the bags, not when he will put them out."
        }
      ],
      "background": {
        "title": "Why the bins overflow",
        "text": "US charity shops often close before residents get home from work, so the bins outside supermarkets fill up fast. Some towns fine people who leave bags beside a full bin."
      }
    },
    {
      "id": "q2",
      "stem": "What can be inferred about the man?",
      "options": [
        "He prefers the supermarket bins.",
        "He works on weekdays.",
        "He has already given the clothes away.",
        "He will be away on Thursday."
      ],
      "correctIndex": 1,
      "type": "inference",
      "explanation": "Donations are now weekdays nine to five, and the woman calls that \"awkward with your job,\" so he must work on weekdays.",
      "walkthrough": [
        {
          "label": "Connect two lines",
          "text": "The new hours are weekdays only, and the woman says that is \"awkward with your job.\" The comment only makes sense if his job is also on weekdays."
        },
        {
          "label": "Test the alternatives",
          "text": "He tried the supermarket bins, so he does not prefer them. He still has the bags, and Thursday is the woman's day off."
        }
      ],
      "background": {
        "title": "The donation run",
        "text": "US charity shops often close before residents get home from work, so the bins outside supermarkets fill up fast. Some towns fine people who leave bags beside a full bin."
      }
    }
  ],
  "audioSegments": [
    { "role": "Woman", "text": "Are you still taking those bags of old clothes to the donation center on Saturday?" },
    { "role": "Man", "text": "That was the plan, but they've changed their hours. Donations are weekdays only, nine to five." },
    { "role": "Woman", "text": "That's awkward with your job. What about the clothing bins outside the supermarket?" },
    { "role": "Man", "text": "I tried those last night. They were completely full." },
    { "role": "Woman", "text": "Well, I've got Thursday off. I could take them to the center for you." },
    { "role": "Man", "text": "Would you? That'd be brilliant. I'll leave them by my front door on Wednesday night." }
  ]
}
```

**フィールド仕様:**

- `transcript`: 全文文字起こし。45〜100語、3〜7ターン（多くは5〜7）
- 各設問に `walkthrough`（2〜4段・`{label?, text}`）と `background`（`{title?, text}`・text 25〜60語）を置く。`background` は場面の習慣や、会話に出た道具・サービスの余談で、答えの語は書かない
- `audioSegments[].role`: `"Man"` と `"Woman"`。声はこの名前の性別で配役される。旧データには Student/Professor などの役割名がある
- `questions[].type`: `"detail"` / `"inference"`（次の行動・提案を含む）/ `"attitude"` / `"purpose"`（「X に言及したのは〜を示すため」）
- `options`: 配列形式（4択）。記号なしの短い句で、4つの文法形をそろえる
- `correctIndex`: 0始まり
- 1会話あたり2問。1問は detail
- 場面: 友人・ルームメイト・同僚の対等な会話。誘い、頼みごと、相談、職場の用件、近況。教授との面談や店員とのやり取りは使わない
- 誤答は会話に出たが役割が違うもの（別の曜日、却下された選択肢、褒められた点）を毎問1〜2個入れる。書き方は `toefl-listening-generator/SKILL.md`

---

## TOEFL Listening: Announcement

構内アナウンスや教員からの連絡（55〜85語）を聞き、2問に答える。Speaker 1名。
導入文は場所を言う（"Listen to an announcement on the campus radio."）。

```json
{
  "title": "Global Food Night",
  "setting": "on the campus radio",
  "transcript": "Attention students! This Saturday, the International Student Association is hosting Global Food Night in the Student Union ballroom from six to nine p.m. Student cooks will serve dishes from more than twenty countries, and there will be live music and a dance performance. Tickets are five dollars at the door, but they're free if you bring a canned food item for the campus food pantry. Come hungry, and bring your friends!",
  "questions": [
    {
      "id": "q1",
      "stem": "According to the speaker, how can students get in for free?",
      "options": [
        "Arrive before six p.m.",
        "Volunteer as a student cook",
        "Donate food to a campus pantry",
        "Join the International Student Association"
      ],
      "correctIndex": 2,
      "type": "detail",
      "explanation": "Tickets are \"free if you bring a canned food item for the campus food pantry,\" so giving food to the pantry is the way in.",
      "walkthrough": [
        {
          "label": "Find the condition",
          "text": "After the price, the speaker adds an exception: tickets are free \"if you bring a canned food item for the campus food pantry.\""
        },
        {
          "label": "Match the paraphrase",
          "text": "Bringing a canned item for the pantry is donating food to it. The student cooks and the association are in the talk, but neither is tied to free entry."
        }
      ],
      "background": {
        "title": "Campus food pantries",
        "text": "Many US colleges run a food pantry where students can pick up groceries without paying. Clubs often collect cans at their events to keep its shelves stocked during the semester."
      }
    },
    {
      "id": "q2",
      "stem": "What can be inferred about students who do not bring a canned food item?",
      "options": [
        "They cannot watch the dance performance.",
        "They will have to pay to get in.",
        "They will be asked to cook a dish.",
        "They must buy tickets in advance."
      ],
      "correctIndex": 1,
      "type": "inference",
      "explanation": "Tickets cost \"five dollars at the door\" unless you bring a can, so students who arrive without one will have to pay to enter.",
      "walkthrough": [
        {
          "label": "Read the rule both ways",
          "text": "The speaker gives a price and an exception: five dollars at the door, but free with a canned food item for the campus food pantry."
        },
        {
          "label": "Take one step",
          "text": "Without a can, the exception does not apply, so the price does. Tickets are sold \"at the door,\" not in advance, and the performance and cooking are never limited."
        }
      ],
      "background": {
        "title": "Cultural nights",
        "text": "International student groups at US universities often hold one big evening a year with home cooking, music and dance. Members may spend weeks rehearsing and testing recipes for it."
      }
    }
  ],
  "audioSegments": [
    {
      "role": "Speaker",
      "text": "Attention students! This Saturday, the International Student Association is hosting Global Food Night in the Student Union ballroom from six to nine p.m. Student cooks will serve dishes from more than twenty countries, and there will be live music and a dance performance. Tickets are five dollars at the door, but they're free if you bring a canned food item for the campus food pantry. Come hungry, and bring your friends!"
    }
  ]
}
```

**フィールド仕様:**

- `setting`: 聞く場所。"in a classroom" / "on the campus radio" / "at a student club meeting" / "in an auditorium" / "at a school event" のように前置詞から書き、ピリオドなし
- `transcript`: 全文文字起こし。55〜85語、4〜7文、1名（`audioSegments` と同じ文）
- 各設問に `walkthrough`（2〜4段・`{label?, text}`）と `background`（`{title?, text}`・text 25〜60語）を置く。`background` はキャンパス文化の余談で、答えの語は書かない
- `questions[].type`: `"detail"` / `"inference"` / `"mainIdea"` / `"purpose"`（本番10問は 6 / 2 / 1 / 1）
- `options`: 配列形式（4択）。文はピリオドあり、句はなし。1問の4つはそろえる
- `correctIndex`: 0始まり
- 1アナウンスあたり **2問**。1問は detail
- 場面: 教員の連絡（提出物、採点、オフィスアワー）、キャンパスラジオの行事宣伝・方針の連絡、クラブの集まり、開演前のお願い、式典のあいさつ。書き方は `toefl-listening-generator/SKILL.md`

---

## TOEFL Listening: Academic Talk

授業かポッドキャストの話（220〜260語）を聞き、4問に答える。Lecturer 1名。
導入文は "Listen to a talk in a biology class." / "Listen to a talk on a business podcast."。例は2問だけ載せる。

```json
{
  "title": "The Formation of Coral Reefs",
  "subject": "life sciences",
  "format": "podcast",
  "transcript": "Today we'll discuss how coral reefs form. Coral reefs are built by tiny marine animals called coral polyps, which secrete calcium carbonate...",
  "questions": [
    {
      "id": "q1",
      "stem": "What is the main topic of the talk?",
      "options": [
        "Marine animal reproduction",
        "The formation of coral reefs",
        "Ocean temperature changes",
        "Coral reef conservation"
      ],
      "correctIndex": 1,
      "type": "mainIdea",
      "explanation": "The speaker opens by announcing the subject: how coral reefs form. The rest of the talk explains that process.",
      "walkthrough": [
        {
          "label": "Listen to the opening",
          "text": "The first sentence sets the agenda: \"Today we'll discuss how coral reefs form.\""
        },
        {
          "label": "Check the scope",
          "text": "Reproduction, temperature, and conservation may come up, but the opening promise is formation, so B is the topic."
        }
      ],
      "background": {
        "title": "Built from the bottom",
        "text": "Coral reefs cover less than one percent of the ocean floor, yet they shelter about a quarter of all marine species. That makes them one of the densest habitats on Earth."
      }
    },
    {
      "id": "q2",
      "stem": "What role do coral polyps play in reef formation?",
      "options": [
        "They eat harmful algae.",
        "They secrete calcium carbonate.",
        "They attract fish species.",
        "They clean the water."
      ],
      "correctIndex": 1,
      "type": "detail",
      "explanation": "The speaker says polyps \"secrete calcium carbonate\" to build hard skeletons, which is their role in reef formation.",
      "walkthrough": [
        {
          "label": "Find the process",
          "text": "Right after the topic sentence, the speaker explains that polyps \"secrete calcium carbonate to form hard skeletons.\""
        },
        {
          "label": "Match the role",
          "text": "That material becomes the reef structure. Eating algae, attracting fish, and cleaning water are not given as their building role."
        }
      ],
      "background": {
        "title": "A shared skeleton",
        "text": "A reef is not one animal but a colony. Thousands of polyps can share a single structure, and each one opens a ring of tentacles at night to feed."
      }
    }
  ],
  "audioSegments": [
    {
      "role": "Lecturer",
      "text": "Today we'll discuss how coral reefs form. Coral reefs are built by tiny marine animals called coral polyps, which secrete calcium carbonate..."
    }
  ]
}
```

**フィールド仕様:**

- `subject`: 分野。導入文の "in a {subject} class" / "on a {subject} podcast" に入る（"biology"、"business"、"life sciences"）
- `format`: ポッドキャストなら `"podcast"`。授業は省く。本番は半分強がポッドキャスト
- `transcript`: 全文文字起こし。220〜260語、1名（本番8本は222〜253語。テストは旧データのため170語から許す）。`audioSegments` は段落ごと
- 各設問に `walkthrough`（2〜4段・`{label?, text}`）と `background`（`{title?, text}`・text 25〜60語）を置く。`background` は講義の概念の起源・数字・現在とのつながりで、答えの語は書かない
- `questions[].type`: `"mainIdea"` / `"detail"` / `"purpose"` / `"inference"`。4問で mainIdea 1・purpose 1・detail と inference。`"vocabulary"` は本番に出ていないので使わない
- `options`: 配列形式（4択）。文はピリオドあり、句はなし。1問の4つはそろえる
- `correctIndex`: 0始まり
- 話し手は "the speaker"、話は "the talk"
- 書き方の詳細（流れ・誤答の作り方）は `toefl-listening-generator/SKILL.md`

---

## TOEIC Part 5: Incomplete Sentences

30問の文法・語彙穴埋め。

```json
{
  "questions": [
    {
      "id": "q1",
      "sentence": "The marketing team ___ the new product launch for next quarter.",
      "options": {
        "A": "is planning",
        "B": "are planned",
        "C": "planning",
        "D": "to plan"
      },
      "correct": "A",
      "explanation": "Singular 'team' takes singular verb.",
      "focus": "verb tense/form"
    },
    {
      "id": "q2",
      "sentence": "All employees must submit expense reports ___ the end of the month.",
      "options": {
        "A": "until",
        "B": "during",
        "C": "by",
        "D": "since"
      },
      "correct": "C",
      "explanation": "'By' indicates a deadline.",
      "focus": "preposition"
    }
  ]
}
```

**フィールド仕様:**

- `options`: オブジェクト形式（`"A"` / `"B"` / `"C"` / `"D"` キー）
- `correct`: `"A"` / `"B"` / `"C"` / `"D"` の文字列（`correctIndex` ではない）
- `focus`: `"verb tense/form"` / `"preposition"` / `"vocabulary in context"` / `"word form"` / `"pronoun"` / `"subject-verb agreement"` / `"conjunction/connector"`
- 問題数: 30問固定

---

## TOEIC Part 6: Text Completion

4パッセージ × 各4問（計16問）。空所は `[1]`〜`[4]` で示す。

```json
{
  "passages": [
    {
      "id": "p1",
      "textType": "business email",
      "text": "Dear Mr. Nakamura,\n\nThank you for your interest in our consulting services. [1] reviewing your company's recent financial reports, our team has identified several areas where we can add value.\n\nWe would like to schedule an initial consultation at your [2]. Please [3] us know your availability for the week of April 14th. We look forward to the [4] of working with you.\n\nBest regards,\nSarah Collins",
      "questions": [
        {
          "id": "q1",
          "blankNumber": 1,
          "type": "grammar",
          "options": {
            "A": "After",
            "B": "While",
            "C": "Before",
            "D": "Until"
          },
          "correct": "A",
          "explanation": "'After reviewing' — team reviewed first, then identified opportunities."
        },
        {
          "id": "q2",
          "blankNumber": 2,
          "type": "vocabulary",
          "options": {
            "A": "expense",
            "B": "convenience",
            "C": "permission",
            "D": "requirement"
          },
          "correct": "B",
          "explanation": "'At your convenience' is a standard polite business phrase."
        }
      ]
    }
  ]
}
```

**フィールド仕様:**

- `textType`: `"business email"` / `"memo"` / `"notice"` / `"letter"` / `"article"`
- `text` 内の空所は `[1]`, `[2]`, `[3]`, `[4]` で示す
- `blankNumber`: 1〜4
- `type`: `"grammar"` / `"vocabulary"` / `"sentence"`（文挿入）
- `correct`: アルファベット文字列（`"A"` など）
- パッセージ数: 4本固定、各4問

---

## TOEIC Part 7: Reading Comprehension

Single / Double / Triple passage の読解。

```json
{
  "setType": "single",
  "passages": [
    {
      "id": "p1",
      "textType": "advertisement",
      "title": "Grand Opening — Riverside Business Center",
      "content": "Riverside Business Center is proud to announce the grand opening of its expanded facilities on April 1st. We now offer 45 fully furnished office suites ranging from 200 to 800 square feet...\n\nFor April, all new tenants receive a 20% discount on their first three months of rent. Free high-speed internet and utilities are included in all lease agreements.\n\nContact our leasing office at 555-0192. Limited spaces available."
    }
  ],
  "questions": [
    {
      "id": "q1",
      "type": "detail",
      "stem": "What is the purpose of the advertisement?",
      "options": {
        "A": "To announce the relocation of a business center",
        "B": "To promote the opening of expanded office facilities",
        "C": "To advertise a temporary sale on office supplies",
        "D": "To recruit new staff"
      },
      "correct": "B",
      "explanation": "The advertisement announces the 'grand opening of expanded facilities.'",
      "passageRef": "p1"
    },
    {
      "id": "q2",
      "type": "inference",
      "stem": "What can be inferred about the internet service?",
      "options": {
        "A": "It is available at an additional cost.",
        "B": "It is provided at no extra charge.",
        "C": "It is only available in conference rooms.",
        "D": "It requires a separate contract."
      },
      "correct": "B",
      "explanation": "'Free high-speed internet...included in all lease agreements.'",
      "passageRef": "p1"
    }
  ]
}
```

**フィールド仕様:**

- `setType`: `"single"` / `"double"` / `"triple"`
- `passages[].textType`: `"advertisement"` / `"email"` / `"memo"` / `"article"` / `"notice"` / `"form"` / `"schedule"`
- `questions[].type`: `"detail"` / `"inference"` / `"notStated"` / `"vocabulary"` / `"intention"`
- `questions[].passageRef`: 複数パッセージ時にどのパッセージか（`"p1"`, `"p2"` など）
- `options`: オブジェクト形式（Part 5 と同様）
- `correct`: アルファベット文字列（`"A"` など）
- Single: 2〜4問、Double: 5問、Triple: 5問

## TOEIC Part 2: Question-Response

応答問題。25問。質問または陳述を聞き、最も適切な応答を3つの中から選ぶ。

```json
{
  "title": "Question-Response Set 1",
  "questions": [
    {
      "id": "q1",
      "stem": "When is the deadline for the budget proposal?",
      "options": {
        "A": "It's due this Friday.",
        "B": "Yes, I submitted it yesterday.",
        "C": "In the conference room."
      },
      "correct": "A",
      "explanation": "The question asks 'When', so only 'It's due this Friday' is a time-related response."
    }
  ],
  "audioSegments": [
    {
      "role": "Woman",
      "text": "Number 1. When is the deadline for the budget proposal?"
    },
    { "role": "Man", "text": "(A) It's due this Friday." },
    { "role": "Man", "text": "(B) Yes, I submitted it yesterday." },
    { "role": "Man", "text": "(C) In the conference room." }
  ]
}
```

**フィールド仕様:**

- `questions[].stem`: 聞かれる質問文
- `questions[].options`: オブジェクト形式（`"A"`〜`"C"` — Part 2は選択肢3つのみ）
- `questions[].correct`: アルファベット文字列（`"A"` / `"B"` / `"C"`）
- `audioSegments`: 質問は Man/Woman 交互、応答3つは反対の性別の話者
- 問題数: 25問（本番準拠）

## TOEIC Part 3: Conversations

会話問題。1会話につき3問×13セット＝39問。
TOEFL Listening Conversation と同構造。会話は必ず Man と Woman の2名。
audioSegments の role は `"Man"` / `"Woman"` を使用（音声割当が一貫する）。
トピックはビジネス文脈（オフィス、会議、出張、顧客対応など）。

```json
{
  "title": "Office Renovation",
  "transcript": "Man: Good morning. I'm here to discuss the office renovation schedule.\nWoman: Yes, let me pull up the contractor's timeline.",
  "questions": [
    {
      "id": "q1",
      "stem": "What is the man's purpose in the conversation?",
      "options": [
        "To discuss the office renovation timeline",
        "To complain about construction noise",
        "To request a change of workspace",
        "To inquire about contractor pricing"
      ],
      "correctIndex": 0,
      "type": "purpose",
      "explanation": "The man says he is there to discuss the office renovation schedule."
    }
  ],
  "audioSegments": [
    {
      "role": "Man",
      "text": "Good morning. I'm here to discuss the office renovation schedule."
    },
    {
      "role": "Woman",
      "text": "Yes, let me pull up the contractor's timeline. The construction team will start next Monday."
    }
  ]
}
```

**フィールド仕様:**

- TOEFL Listening Conversation と同一構造
- `audioSegments[].role`: `"Man"` または `"Woman"`（TOEICのキャラクター一貫性ルール）
- `options`: 配列形式（TOEFL Listening と同様）
- `correctIndex`: 0始まり
- 1会話あたり3問、13セットで39問がフルセット

## TOEIC Part 4: Talks

説明文問題。1トークにつき3問×10セット＝30問。
TOEFL Listening Lecture と同構造。トークは Speaker 1名。
audioSegments の role は常に `"Speaker"`。
トピックはビジネス関連（アナウンス、プレゼン、ラジオ広告、音声メッセージなど）。

```json
{
  "title": "Airport Announcement",
  "transcript": "Attention all passengers. Flight 247 to Chicago is now boarding at Gate 12.",
  "questions": [
    {
      "id": "q1",
      "stem": "Where does this announcement most likely take place?",
      "options": [
        "At a train station",
        "At an airport",
        "At a bus terminal",
        "At a hotel lobby"
      ],
      "correctIndex": 1,
      "type": "inference",
      "explanation": "The announcement refers to a flight number, gates, and boarding passes."
    }
  ],
  "audioSegments": [
    {
      "role": "Speaker",
      "text": "Attention all passengers. Flight 247 to Chicago is now boarding at Gate 12."
    }
  ]
}
```

**フィールド仕様:**

- TOEFL Listening Lecture と同一構造
- `audioSegments[].role`: 常に `"Speaker"`（1名の話者）
- `options`: 配列形式
- `correctIndex`: 0始まり
- 1トークあたり3問、10セットで30問がフルセット

---

## Dictation

短い英文1文を音声で聞き、単語カードを正しい順番に並べる問題。
フェイク選択肢（distractor）が混ざっているため、注意深く聴く力を訓練する。
詳細は `dictation-generator` スキルの `references/dictation-schema.md` を参照。

```json
{
  "title": "Daily Life Dictation",
  "sentences": [
    {
      "id": "s1",
      "text": "I usually take the bus to work in the morning.",
      "wordCount": 10,
      "distractors": ["train", "evening", "home"]
    },
    {
      "id": "s2",
      "text": "The coffee shop opens at seven on weekdays.",
      "wordCount": 8,
      "distractors": ["closes", "eight", "weekends"]
    }
  ]
}
```

**フィールド仕様:**

- `sentences[].text`: ディクテーション対象の英文（1文・6〜14語）
- `sentences[].wordCount`: `text` の語数（空白分割と一致）
- `sentences[].distractors`: フェイク単語の配列（2〜3個、正解文に含まれない単語）
- 1セットあたり6文推奨
- 音声: `public/audio/dictation/<fileBasename>/<n>.mp3`（`npm run generate-audio` で生成）
