---
name: toefl-listening
description: >
  TOEFL iBT 2026 Listening セクションの問題JSONを生成するスキル。
  「TOEFL Listening」「Choose a Response」「Conversation」「Announcement」
  「Academic Talk」「Lecture」「リスニングの練習」などの発言でトリガーする。
  TOEIC Listening（Part 2-4）や他のTOEFLセクションには使わない。
  難易度指定がなければ Module 1（標準）で生成する。
  Listening は音声の生成（TTS）が別途必要。
---

# TOEFL Listening Section

## 先に確認すること

- `../english-question-generator/references/question-schemas.md` を先に読む
- `../english-question-generator/references/explanation-and-background.md` を先に読む
- 生成対象タスクの既存サンプルを `public/questions/toefl/listening/` で確認する

## タスク一覧

| タスク            | 音声時間  | 1音声あたりの設問数 | 主な評価スキル     |
| ----------------- | --------- | ------------------- | ------------------ |
| Choose a Response | 2〜4秒（4〜10語）      | 1問（4択）          | 実用的な応答理解   |
| Conversation      | 45〜100語・3〜7ターン  | 2問                 | 対話理解           |
| Announcement      | 55〜85語・4〜7文       | 2問                 | 詳細・条件の把握   |
| Academic Talk     | 220〜260語             | 4問                 | 講義理解・構造把握 |

## 各タスクの保存先

| タスク            | 保存先                                           |
| ----------------- | ------------------------------------------------ |
| Choose a Response | `public/questions/toefl/listening/response/`     |
| Conversation      | `public/questions/toefl/listening/conversation/` |
| Announcement      | `public/questions/toefl/listening/announcement/` |
| Academic Talk     | `public/questions/toefl/listening/lecture/`      |

## 解説と背景知識

書き方は `../english-question-generator/references/explanation-and-background.md`。全タスク共通で、各設問に次の3つを入れる。

- `explanation`（20〜35語）: 正解の核心を1〜2文で言い切る
- `walkthrough`（2〜4段・合計50〜90語）: `{label?, text}` の配列。誰の発言か→橋渡し→罠の切断の順
- `background`（`{title?, text}`・text 25〜60語）: 折りたたみで見せる余談。答えの語は書かない

`explanation` と `walkthrough` は役割を分ける。前者は結論、後者は道。同じ文を繰り返さない。

## 本番との差を生まないための指針

詳細仕様は `question-schemas.md` の Listening 節が正。出典は ETS 公式 Test Specifications (2026) と公式模試の観察。

### Choose a Response

本番16問から抜き出した形。

**発話（`stem` = 音声）**

- 1文、4〜10語。`role` は `"Man"` / `"Woman"`。友人・同僚・クラスメートに話しかける日常の一言
- 型の割合（本番16問）: wh-疑問 10、否定疑問 2、yes/no 疑問 2、提案 1、平叙文 1。数問まとめて作るときは wh-疑問を半分以上にし、残りに他の型を1つずつ
  - wh-疑問: Who is the speaker for tonight's event? / When is your next meeting? / How was the conference? / How long do these meetings usually last? / How often do you play tennis? / How are you getting home tonight? / Why is Professor Chen's office door locked? / Why didn't you take the job in Seattle? / How long will the repairs on the bridge take?
  - 否定疑問: Didn't you sign up for the photography class? / Didn't you use to live in Montreal?
  - yes/no 疑問（中身は wh）: Do you know how to join the conference call? / Do you happen to know where Mr. Ortiz's office is? / Have you heard back from the landlord?
  - 提案: How about we leave a little earlier tomorrow?
  - 平叙文: They've moved the deadline up to Wednesday.

**正解**

- **Yes / No / Sure で始めない**（本番16問で0回）。Yes・No 始まりの選択肢は誤答に回す
- 4問に3問は間接的な応答。直接の答えは wh-疑問に事実で答えるときだけ（Tomorrow at 10 a.m. / Three times a week. / It's the former chair of the department.）
- 間接的な応答の型:
  - 前提をずらす: How long will the repairs take? → They haven't even started yet. / How was the conference? → I couldn't attend the whole thing.
  - 状況だけ伝える: Didn't you sign up…? → I'm still on the waiting list. / Have you heard back…? → Still nothing, unfortunately.
  - 調べる・案内する: Do you know how to join the call? → Let me check the meeting invite. / …where Mr. Ortiz's office is? → I'm heading that way myself.
  - 別の言い方で答える: How long do these meetings last? → We tend to be out by noon. / Didn't you use to live in Montreal? → For three years, back in college.
  - 発言から次の行動を言う: They've moved the deadline up to Wednesday. → Then we'd better start tonight.
- 間接的な応答のうち3問に1問（全体の4問に1問）は**質問で返す**: Is seven too early for you? / Is your offer of a ride still open? / Doesn't she teach on Tuesdays? / Who says I didn't?

**誤答3つ**（1問に型を混ぜる。誤答3つのうち1〜2個は発話の語を繰り返す）

Yes / No / Sure 始まりの誤答はどの発話型にも使える（否定疑問 → No, the sign is on the door. / yes/no 疑問 → Yes, I hurt my back lifting boxes. / 提案 → Sure, I'll leave it on your desk.）。そのあとの内容がずれている

1. 発話の語・似た音を別の意味で使う: sign up → No, the sign is on the door. / speaker → We'll speak about it… / last → I'll be very late / leave → I'll leave it on your desk / back → I hurt my back / locked → I locked my bike outside / How long → It's about a mile long. / How are you getting home → I'm getting better, thanks.
2. 別の wh に答える: when ↔ where（It's in the conference room.）、how long → Since last Monday morning.、who → We're at a table with Yasmine and Jim.、where → He's the head of marketing.
3. wh-疑問に Yes / No で答える: Yes, there were many speakers. / Yes, I'll be there. / Yes, I've been there twice.
4. 話題の関連語だけ合う: photography → I take pictures almost every weekend. / office → It's a big room with a nice view. / landlord → He lives on the top floor.
5. 意味の取り違え・時制のずれ: moved the deadline up → Great, that gives us more time. / How are you getting home tonight? → I got home really late last night.
6. 発話と無関係（1問に最大1つ）: Can you pass me that pen? / I overslept.

**書式**

- 選択肢は3〜9語、最長と最短の差は4語以内。正解だけ長くしない
- 大文字始まり、ピリオドか疑問符で終える。句だけの答えも可（Tomorrow at 10 a.m. / Since last Monday morning.）
- `correct` は複数ファイルを通して A〜D に散らす
- `explanation`（20〜35語）: 正解の応答がなぜ噛み合うかを言い切る
- `walkthrough`（2〜4段）: 発話の機能（wh 疑問 / 否定疑問 / 提案）→正解の応答の型→語の繰り返し・別の wh の誤答を切る
- `background`（各設問・`{title?, text}`）: 慣用句や社会習慣の余談。答えの語は書かない

### Conversation

本番19問（会話＋設問）から抜き出した形。

**話者と場面**

- 男女1人ずつ。`role` は `"Man"` / `"Woman"`（設問も "the man" / "the woman" と呼ぶ）。Student/Professor のような役割名は使わない
- 2人は対等な関係: 友人、ルームメイト、同僚、近所の人。教授との面談や店員と客のやり取りは出ない
- 場面: 誘い（ランニング会、映画会）、頼みごと（引っ越し、寄付の持ち込み）、相談（贈り物、銀行、車の修理、授業選び、体調）、職場（取引先の要望、予算報告、会議の議題、チーム行事）、近況（新しいカフェ、部屋探し、読書）
- 第三者を名前で出してよい（Dana, Ms. Osei, Anna, Carla）。話者どうしが名前で呼ぶのは時々（Mike）

**長さと流れ**

- 45〜100語、3〜7ターン（多くは5〜7）。1ターンは1〜3文、5〜30語。語数は `audioSegments` の text を空白で区切って数える（テストと同じ）
- 1ターン目で話題を出す: 質問（Are you still…? / Did you finish…? / Do you want to join…?）か用件（I need to get my car checked. / I really need to find a gift for…）
- 途中に**ひねりを1つ**: 予定の変更、問題、却下される選択肢（but / though / Thing is, … / True, but …）
- 最後は決定か次の行動（I'll give her a call. / I'll do that tonight. / I better do that now. / I'll forward it to you.）。問題が残ったまま終わってもよい（Oh. I'd completely forgotten about that.）
- 話し言葉: 縮約形、Oh / Well / Right / Yeah / you know?、短い返答（Plenty. / Such as? / Not yet.）、慣用句（bite off more than you can chew, count me in, stage fright, come out ahead in the long run, stay on track）

**誤答の材料を会話に埋める**

誤答の多くは「会話に出たが役割が違うもの」。設問を決めてから、それに対する候補を会話に置く。

- 時: 元の予定は土曜 → 平日のみに変更 → 相手が木曜休み → 水曜の夜に置いておく（問: いつ置くか）
- 選択肢: 金利の良い銀行 vs 手数料の少ない銀行、映画 vs ジャズコンサート、2つの授業
- 評価の対象: 香り・雰囲気は良い、Wi-Fi は速い、サービスが遅い（問: 何が不満か）
- 否定された原因: 睡眠は十分（Plenty.）→ 食事が原因

**設問**

型の割合（本番19問）: detail 11、次の行動・提案 4、inference 2、attitude 1、言及の目的 1。2問のうち1問は detail、もう1問は次の行動か inference / attitude / 言及の目的にする。会話全体の目的を問う設問（Why does the man talk to the woman?）は出ていない。

| type | 本番の stem |
| --- | --- |
| `detail` | What does Dana tell new runners? / When will the man leave the bags out for the woman? / What does Ms. Osei want? / What is the woman's problem? / Why does the man want to join a photography club? / What did the man dislike about the new café? / What makes the woman unwilling to live on Maple Street? / Why doesn't the man believe that kitchenware would be a good gift? / What does the man say he will do this evening? / What will the woman let the man know? |
| `inference`（次の行動・提案もこれ） | What will the man most likely do next? / What will the woman probably do next? / What is the woman likely to suggest to her roommate? / What can be inferred about the woman's understanding of the cost savings plan? / What does the woman suggest about her job? |
| `attitude` | What attitude does the man have about an event? |
| `purpose` | The woman mentions her parents in order to indicate that（stem は "?" なし、選択肢は小文字始まり・ピリオドなし） |

- stem は12語以内。"the man" / "the woman" か第三者の名前で呼ぶ
- 次の行動は最後の発言から1歩で決まる: "I'll give her a call." → Call a mechanic on Maple Street。"I better do that now."（添付を見る）→ Read an email
- inference は2つの発言を組み合わせる: 「来週でいい？」→「計画に欠かせない」→ She was unaware of its importance。「仕事が忙しくて本を開けなかった」＋「読書してる」→ It is less busy now than it was in the past
- 言及の目的: 誘いへの返事として親の来訪を言う → she is not going to see a movie

**選択肢**

- 4つ。A〜D の記号は付けない。2〜9語で、4つの文法形をそろえる:
  - "To + 動詞": 目的を問う Why（Why does the man want to join…? → To learn more）と tell / suggest to（To take things slowly at first）
  - "She/He + 動詞" の文: 理由を問う Why（Why doesn't the man believe…? → He believes that Anna may prefer to buy her own.）、say / problem / inference / attitude
  - 名詞句: What / Which（The speed of service）
  - "On + 曜日 + 時間帯": When（On Wednesday evening）
- 書式: 文は大文字始まり・ピリオドあり。句は大文字始まり・ピリオドなし。`purpose` の "in order to indicate that" だけ小文字始まり・ピリオドなし
- 正解は言い換える: fatigued → lacking energy / colors a bit brighter → A small change to the designs / stage fright → nervous / sent it to Carla → asked a colleague / could be quicker with the service → The speed of service / a high-rise is being built, noise and traffic → The impacts of new construction。次の行動・すると言ったことが答えなら、会話の語をそのまま使ってよい（Read some course reviews / Open an account with Delta Savings / Call a mechanic on Maple Street）
- 誤答3つの作り方:
  1. 会話に出たが役割が違うもの（毎問1〜2個）: Thursday morning（相手の休み）、Saturday morning（元の予定）、Greenborough Bank、The cost of rent（安いと言われた）、She is not sleeping well（Plenty と答えた）
  2. 会話の語を使って意味をずらす: menu → Photos of the dishes on the menu / book → She works for a book publisher
  3. 場面にありそうだが会話に出ないもの: Take a bus / To stretch well before every run / Apply for a banking job
- 正解だけ長い・具体的、にしない。`correctIndex` は複数ファイルを通して0〜3に散らす
- `explanation`（20〜35語）: 根拠の発言を短く引用し、正解の核心を言い切る
- `walkthrough`（2〜4段）: 根拠の発言→正解への橋渡し→目立つ誤答（別の曜日・却下された案）の切断
- `background`（各設問・`{title?, text}`）: 場面の習慣（donation center, lease, potluck）や、会話に出た道具・サービスの余談

### Announcement

本番10問（アナウンス＋設問）から抜き出した形。

**場面と話し手（`setting`）**

- 導入文は場所を言う: Listen to an announcement in a classroom. / on the campus radio station. / at a student club meeting. / in an auditorium. / at a school event.。`setting` に "in a classroom" のように前置詞から書く（ピリオドなし）。画面に "Listen to an announcement {setting}." と出る
- 本番10問の内訳: 教室で教員が 3（提出物の構成、グループ課題の採点変更、オフィスアワー）、キャンパスラジオ 4（連絡先の確認、アーカイブの公開、ジャズコンサート、レクリエーションセンター開館）、クラブの集まり 1、講堂で劇の開演前 1、表彰の夕食会 1
- 閉鎖・変更の連絡だけに寄せない。**行事の宣伝**（オープンハウス、コンサート、開館）と**教員からの連絡**を多めに、方針・規則・マナーのお願いも混ぜる
- 話し手は1人。男女半々。話し手が誰かは名乗らせず、言葉づかいから分かるようにしてよい（My fellow actors and I → 俳優、my office hours → 教員）

**長さと流れ**

- 55〜85語、4〜7文（本番は57〜83語）。語数は `audioSegments` の text を空白で区切って数える（テストと同じ）
- 1文目で用件を言う。出だし: Attention students. / Hey everyone, quick heads up about… / Welcome, everyone! Just a quick reminder that… / Good afternoon, students! / Good evening, everyone, and thank you for joining us at… / I'd like to let you know about… / I want to make sure everyone is aware that…
- 2〜4文目で詳細: 曜日と時刻（this Thursday between 1 and 5 P.M. / six p.m. to ten p.m.）、場所（room 305, the Student Union）、**3〜4項目の列挙**（introduction, methodology, results, and discussion / tacos, burgers, and vegetarian options / your courses, food services, and campus events）
- 後半に**条件・例外・理由・使い道を1つ**: but you must present your student ID / If these hours don't work for you, please email me / This change is because… / Proceeds from food sales will benefit… / For that same reason, …。設問の多くはここから出る
- 締めは呼びかけか念押し: Come hungry and support a great cause! / We hope to see many of you there. / So now, sit back and enjoy the performance! / Late submissions will not be accepted.
- 宣伝やあいさつは感嘆符を使う（本番10問中6問に "!"）。数字は時刻を語で書くことが多い（six p.m.）、部屋番号は数字（Room 305）

**設問**

型の割合（本番10問）: detail 6、inference 2、mainIdea 1、purpose 1。2問のうち1問は detail、もう1問は inference / mainIdea / purpose から選ぶ。"Why does the speaker mention…?" を毎回入れない。

| type | 本番の stem |
| --- | --- |
| `detail` | Which section must be included in the midterm project? / What significant change has been made to the grading of group projects? / According to the speaker, how can students win a gift card? / Where will the next club meeting be held? / What does the professor say about her availability outside the scheduled office hours? / Why are students encouraged to buy food? |
| `inference` | Who most likely is the speaker? / What can be inferred about the recreation center? |
| `mainIdea` | What is the main topic of the announcement? |
| `purpose` | Why does the speaker say, "Thank you for your support"? |

- 話し手は "the speaker"、教室なら "the professor"。"her" / "his" を使うなら `voices` の声の性別と合わせる
- detail の根拠は後半の条件・理由・使い道に置くことが多い（使い道 → Why are students encouraged to buy food?、条件 → availability outside office hours）
- 変化を問う（What … change …?）ときは、元のやり方・変更の理由・ついでの申し出を誤答に回す
- inference は1つの条件から1歩: 学生証を見せる → Only enrolled students have access.。"Who most likely is the speaker?" は自分を指す言葉（My fellow actors and I）が根拠
- purpose は引用した一言の直前の文が根拠: Because of your support, our athletes now train at… → The audience donated funds for training facilities.

**選択肢**

- 4つ。A〜D の記号は付けない。設問の形に合わせて4つの文法形をそろえる:
  - 名詞句: Which / What（Methodology / Verification of student information / Individual grades based on contributions）
  - 前置詞句: Where（In Room 305 / In the library）
  - 動詞の原形: how can students…?（Participate in a scavenger hunt / Volunteer at the event）
  - "To + 動詞": Why（To raise money for an organization）
  - 文: say about / inferred / Why does the speaker say（She can arrange appointments outside the scheduled hours. / Only enrolled students have access. / The audience donated funds for training facilities.）
- 書式: 文は大文字始まり・ピリオドあり。句は大文字始まり・ピリオドなし。1問の4つはそろえる（テストで確認）
- 正解は言い換えることが多い: verify their contact information → Verification of student information / email me to schedule an appointment → arrange appointments / benefit the Hunger Relief Fund → raise money for an organization / contributed to our program … train at … athletic centers → donated funds for training facilities。列挙の1項目や場所を問う設問は、音声の語のまま（Methodology / In Room 305）
- 誤答3つの作り方（本番30個の内訳はおよそ 音声の語を使う 13・言われていないが場面にありそう 14・矛盾 3）:
  1. 音声に出たが役割が違うもの: 例として挙がった項目（courses, campus events → 主題ではない）、元のやり方（Group grades）、変更の理由（equal contributions）、ついでの申し出（meetings with the professor）、別の行事の場所（Student Union → 会合の場所ではない）、時の読み違え（開館日の Saturday → It is only open on Saturdays.）
  2. 音声の語を使って意味をずらす: flash photography → A professional photographer / email → She checks her email messages only one or two times each week.
  3. 場面にありそうだが言われていないもの: 論文の Abstract / Literature review、会合の場所の library、Volunteer at the event / Be among the first to arrive / Donate to the archive、To support local restaurants
  4. 音声と矛盾するもの（時々）: free → There is a small fee for all students. / grand opening, newly renovated → It is still under construction.
  5. 数字の入れ替え（時々）: Room 305 → In Room 604
- 正解だけ長い・具体的、にしない。`correctIndex` は複数ファイルを通して0〜3に散らす（本番10問は A3・B1・C4・D2）
- `explanation`（20〜35語）: 根拠の一文を短く引用し、正解の核心を言い切る
- `walkthrough`（2〜4段）: 根拠の一文→言い換えの橋渡し→例・理由・別の行事など、役割の違う誤答の切断
- `background`（各設問・`{title?, text}`）: キャンパス文化（add/drop, orientation, dining hall, office hours, student portal）の余談。答えの語は書かない

### Academic Talk

本番8本（4問1セット、設問14問を確認）から抜き出した形。

**場面と話し手（`subject` / `format`）**

- 導入文: Listen to a talk on a business podcast. / on a life sciences podcast. / on a physical sciences podcast. / in an environmental science class. / in a biology class. / in a geography class.
- `subject` に分野（"biology"、"life sciences"）、ポッドキャストなら `format: "podcast"`。授業は `format` を省く。本番は podcast 4・class 3（＋不明1）なので、半分はポッドキャストにする
- 分野: ビジネス（クラウドファンディング、企業統治、フランチャイズ）、生命科学（サンゴ礁、遺伝子変異、生物多様性）、物理（超伝導）、地理（都市化）。ビジネスを人文・歴史と同じくらい入れる
- 話し手は1人、男女半々。授業でも学生とのやり取りはなく、1人で話し切る

**長さと流れ**

- 220〜260語、13〜22文（本番は222〜253語）。段落は2〜4。`audioSegments` は段落ごとに分ける
- 出だしを散らす。"Today we will discuss X." を続けない:
  - 用語の定義から: Let's talk about corporate governance. Corporate governance is the way a company is governed and managed.
  - 現象から用語へ: Across the world, cities have grown a lot… We have a term for this phenomenon—urbanization—…
  - 問いかけ: You might've heard about genetic mutations before. But, what is a genetic mutation, exactly?
  - 歴史の発見から: In 1911, a Dutch physicist found that when mercury was cooled…
  - 誘い: Let's dive into the fascinating world of coral reefs, which…
- 骨組みは **定義 → 仕組み・利点（例つき）→ 転換（課題・脅威）→ 対策か今後**。8本中8本に転換がある: However, there are challenges. / But coral reefs are in trouble. / Of course, putting … into practice isn't always easy. / The story of urbanization isn't all roses, though. / But that system comes with strings attached.
- 例を1〜2個、名前を出して置く（高性能クーラー、水銀、抗生物質への耐性、リニアモーターカー、ミツバチと菌類）。purpose の設問はここから作る
- たとえを1つ: It's like hundreds of degrees colder than your freezer. / Think of it as buying a business with the instructions included. / kind of like how two magnets push apart
- 3項目の列挙を2〜3回（shareholders, managers, customers, and suppliers / habitat destruction, pollution, and climate change）。自問自答（So why would a company share its brand this way? / So then, why are mutations so puzzling to scientists? Well, …）と話し言葉（OK, so, / Well,）を少し

**設問**

4問のうち、mainIdea 1・purpose 1 を必ず入れ、残り2問を detail と inference にする（完全な1セットの内訳が mainIdea・detail・purpose・inference）。確認した14問の内訳は detail 5・purpose 5・mainIdea 3・inference 1。vocabulary（"What does ATP stand for?"）と NOT 問題は出ていない。

| type | 本番の stem |
| --- | --- |
| `mainIdea` | What is the main topic of the talk? |
| `purpose` | Why does the speaker discuss a cooler? / Why does the speaker mention mercury? / Why does the speaker mention antibiotic resistance? / Why does the speaker mention overcrowded neighborhoods? / Why does the speaker compare franchising to buying a business with the instructions included? |
| `detail` | The speaker mentions what factor that can help a product achieve long-term success on the market? / What does the speaker say about coral gardening? / What challenge related to biodiversity is mentioned? / According to the speaker, what are researchers trying to do? / Which challenge to the study of genetic mutations does the speaker discuss? |
| `inference` | What can be inferred about the customers of a business that uses crowdfunding? |

- 話し手は "the speaker"、話は "the talk"。"the professor" / "the lecture" は使わない
- detail の5問中2問が「課題」を問う。転換の後ろに課題を2〜3個並べ、1つを正解、近い言い回しを誤答にする
- purpose は例・たとえ・事例が支える主張を答えさせる: クーラー（遅延を伝えず倒産）→ To emphasize the importance of maintaining the trust of investors。水銀（1911年に発見）→ To identify the superconductor that was discovered first
- inference は離れた2文を組み合わせる: 「最初の製品を eventually 受け取れる」＋「製造・発送の遅れ」→ They do not always receive their product very soon after paying for it.

**選択肢**

- 4つ。A〜D の記号は付けない。設問の形で文法形をそろえる:
  - mainIdea: 名詞句か how 節。正解は**用語を使わずに言い換える**（crowdfunding → A way of raising money for business projects / corporate governance → How companies are directed and operated / biodiversity → The importance of diverse ecosystems）
  - purpose: "To + 動詞"（To provide an example of / To emphasize / To identify / To illustrate / To stress / To demonstrate / To show / To explain / To discuss / To highlight / To describe / To suggest）
  - detail: 名詞句・動名詞句（Predicting specific outcomes / Excitement among the public about the product）、動詞の原形（Find materials that superconduct at higher temperatures）、"say about" なら "It …." の文
  - inference: "They …." の文
- 書式: 文は大文字始まり・ピリオドあり。句は大文字始まり・ピリオドなし。1問の4つはそろえる（テストで確認）
- 正解の言い換え: create buzz → Excitement among the public / transplant them to degraded reefs → moving healthy coral pieces to areas where coral reefs are damaged / Predicting the outcome of specific mutations → Predicting specific outcomes
- 誤答の作り方:
  1. mainIdea: 広すぎる（The risks and rewards of investing in new businesses）、ずれた（A new type of online business）、一部だけ（A reason that people donate money / Strategies for sustainable land use ← 最後の1文）、同じ分野の別の話題（Leadership styles in management / Marketing strategies for corporations ← marketing は列挙の1語）
  2. purpose: 例の役割の読み違え（失敗例を To provide an example of a successful business project）、別の段落の話題（To discuss the development of maglev trains / To explain why pollution is an issue）、例の語を使った言われていない話（To illustrate how mercury reacts with magnets / To explain why franchise fees keep rising）
  3. detail: 音声の語を使って意味をずらす（banks → Receiving a large investment from a bank / antibiotics → Administering antibiotics / conservation programs → The decline of conservation programs / friction → Collect and store some of the energy created by friction）、場面にありそうだが言われていない（Natural events, such as droughts / Understanding DNA replication / Use solar energy in making superconductors）
  4. inference: 役割の取り違え（They are often banks and venture capitalists.）、語の流用（campaigns → They often personally participate in advertising campaigns.）
- `correctIndex` は複数ファイルを通して0〜3に散らす（本番14問は A3・B6・C1・D4）
- `explanation`（20〜35語）: 根拠の一文を短く引用し、正解の核心を言い切る
- `walkthrough`（2〜4段）: 根拠→言い換えの橋渡し→別の段落・用語を流用した誤答の切断
- `background`（各設問・`{title?, text}`）: 講義の概念の起源・数字・現在とのつながり。4問で同じ話を繰り返さず、設問ごとに違う角度を選ぶ

## 自己チェック

- [ ] 各設問の explanation が20〜35語で、正解の核心を言い切っている
- [ ] 各設問の walkthrough が2〜4段・合計50〜90語で、根拠→橋渡し→罠の切断を含む
- [ ] 各設問の background が `{title?, text}` で、text が25〜60語、正解の語を含まない
- [ ] Choose a Response: 正解が Yes / No / Sure で始まっていない
- [ ] Conversation: 2問のうち1問が detail
- [ ] Announcement: `setting` があり、2問のうち1問が detail。"Why does the speaker mention…?" に偏っていない
- [ ] Academic Talk: mainIdea 1・purpose 1 を含み、vocabulary を使っていない。ポッドキャストなら `format: "podcast"`
- [ ] `npx vitest run src/lib/toefl-listening` が通る

## 注意

- Speaking とは異なり、スクリプトを使わず問題JSONの指示に従う
- 音声生成は `scripts/generate-audio.ts` で行う（問題生成とは別工程）

## 実行手順

1. `scripts/make-question.sh <task>` で雛形JSONを作成（未対応のタスクは手動で作成）
2. `TODO` を本番問題に置換
3. 各設問に `explanation` / `walkthrough` / `background` を書く
4. JSON構造を `question-schemas.md` と照合
5. 保存先パスを報告
