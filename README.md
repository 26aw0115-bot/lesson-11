# 自作アプリのひな形（第11回）

WebアプリケーションI 第11回の教材です。冬休みは、このREADMEを見ながら一人で進めます。

- [はじめに（1回だけ）](#はじめに1回だけ)
- [開発の1周（毎回くり返す）](#開発の1周毎回くり返す)
- [AIへの頼み方](#aiへの頼み方)
- [困ったとき](#困ったとき)
- [Classroomでの質問のしかた](#classroomでの質問のしかた)

## はじめに（1回だけ）

0. 名前とメールが公開されないように、GitHub の Settings を確かめます。
    - Emails：「Keep my email addresses private」と「Block command line pushes that expose my email」をオンにします。
    - Public profile：Name に本名が入っていたら、ニックネームに変えるか、空にします。GitHub 上で作られる commit に、この名前が入ります。
1. GitHub で **Use this template → Create a new repository** を選びます。Fork は使いません。
2. 名前は英小文字とハイフン（例：`book-log`）、公開範囲は Public にします。
3. できた自分のリポジトリを clone して、Antigravity IDE でフォルダーを開きます。
4. ターミナルで、次を1行ずつ実行します。

```bash
git config user.name "自分のGitHubユーザー名"
git config user.email "自分のnoreplyアドレス"
npm ci
npm run dev
```

- noreply アドレスは、GitHub の Settings → Emails にあります。
- `Local:` のURLを開き、カードが3枚出たら準備は完了です。
- Node.js は 22.22.0 以上が必要です（`node -v` で確認できます）。

> **載せないもの：** Public のリポジトリは誰でも見られます。本名・学籍番号・連絡先・パスワード・APIキーは、ファイルにも commit の名前にも入れません。AIにも渡しません。

## 開発の1周（毎回くり返す）

1つの作業で、1周します。途中でやめる日も、動く状態で push まではしておきます。

| 手順 | 場所 | やること | できたしるし |
|---|---|---|---|
| 0 | IDE | 左下を `main` にして、丸い矢印を押す | 最新になる |
| 1 | IDE | 左下の `main` → **Create new branch…** → 名前を入力 | 左下が新しい名前に変わる |
| 2 | IDE | 自分の考えを3行書き、AIと計画してから作る。保存する | ブラウザで思ったとおりに動く |
| 3 | IDE | 枝分かれのボタン → ファイル名を押して、差分を見る | 変えたところだけに色が付く |
| 4 | IDE | Changes の **＋** → メッセージ → **Commit** | Publish Branch に変わる |
| 5 | IDE | **Publish Branch**（2回目からは **Sync Changes**） | Commit が薄い色になる |
| 6 | GitHub | **Compare & pull request** → 4項目を書く → **Create pull request** | Open と出る |
| 7 | GitHub | Files changed を見直す → Conversation → **Merge pull request** → **Confirm merge** | Merged と出る |
| 8 | IDE | 左下を `main` に切り替えて、丸い矢印を押す | 変更が main に入っている |

commit の前に、4つを確かめます。

- [ ] 思ったとおりに動く
- [ ] 差分を全部読んだ
- [ ] 頼んでいない変更がない
- [ ] 自分の言葉で説明できる

説明できないコードは commit しません。AIに聞くか、もっと小さく作り直します。

<details>
<summary>同じことをコマンドでする場合</summary>

| 画面の操作 | コマンド |
|---|---|
| Create new branch… | `git switch -c ブランチ名` |
| Changes の ＋ | `git add .` |
| Commit | `git commit -m "メッセージ"` |
| Publish Branch | `git push -u origin ブランチ名` |
| main に切り替えて、丸い矢印 | `git switch main` → `git pull` |

</details>

## AIへの頼み方

コードはAIに書かせてかまいません。決めるのと、説明するのは自分です。

1. 下のひな形をメモ帳に貼り、「自分の考え」の3行を、AIを使わずに書きます。
2. 全文をAIに貼って、計画だけ出させます。
3. 計画を見て、必ず1つ返事をします。納得したら「進めて」と返します。
4. できたコードの1か所を、自分の手で変えます。

```text
docs/plan.md と AGENTS.md を読んでください。

目的：/ の画面に、読んだ本を一覧で出したい。

自分の考え：
- 並べるもの：title、author、date。感想は長いので、一覧には出さない。
- 変えるファイル：src/data/items.json と src/pages/HomePage.jsx だけ。
- 作り方：JSONに見本を3件入れて、map でカードを並べる。

確かめ方：3件のカードが並び、題名・著者・日付が出ること。

私の考えに足りないところがあれば、理由と一緒に教えてください。
まず計画だけ出してください。まだファイルは変えないでください。
```

| 計画で見るところ | 返事の例 |
|---|---|
| 頼んでいないファイルを変えないか | 「〇〇は変えないでください」 |
| 習っていない技術がないか | 「習った書き方だけで、計画を出し直して」 |
| 自分の考えと違うところはどこか | 「なぜ〇〇にしたのですか？」 |
| どれも問題がない | 「一番つまずきやすいところはどこですか？」 |

## 困ったとき

30分進まなかったら、最後の commit まで戻します。それでもだめなら、Classroomで質問します。

| 状況 | 直し方 |
|---|---|
| 変更したのに、Changes に出ない | ファイルを保存する。それでも出なければ、一覧の上の丸い矢印を押す |
| push でサインインを求められる | ブラウザで許可する |
| main のまま作業していた（commit 前） | 左下の `main` → Create new branch…。変更はそのまま移る |
| Compare & pull request が出ない | Pull requests → New pull request → compare で自分のブランチを選ぶ |
| 「Try the new pull requests Overview page!」と出る | Not now を押す |
| Merge のときに、自分のメールが表示される | 押さずに Cancel。Settings → Emails で「Keep my email addresses private」をオンにして、ページを開き直す |
| PRの送り先が先生のリポジトリになる | Fork している。Use this template で作り直す |
| マージしたのに、コードが古い | 左下を `main` に切り替えて、丸い矢印を押す |
| ＋を取り消したい | Staged Changes の － を押す。変更は残る |
| 画面が赤いエラー、または真っ白 | エラー文をAIに貼り、「直す前に原因を説明して」と頼む |
| カードの欄が空っぽ | JSON の項目名と、map の中の名前が同じか見る |
| AIが同じ間違いをくり返す | 新しい会話を始める。依頼を半分の大きさにする |
| AIの使用量の上限に達した | 回復を待つ。その間は、これまでの教材を見て自分で書く |

### 変更を捨てる

捨てた変更は戻せません。先に差分を見ます。

1. Changes の戻る矢印を押します。
2. 新しく作ったファイルも消すなら **Discard All … Files** を選びます。

### ブランチごと捨てる

1. 上の手順で、変更を捨てます。残したまま移ると、変更が `main` に付いてきます。
2. 左下で `main` に切り替えます。
3. **… → Branch → Delete Branch…** で、捨てるブランチを選びます。

### 名前とメールを直す

commit に本名や学校のメールが入っていたとき、またはメールの公開を理由に push を断られたときの直し方です。push する前に行います。

```bash
git config user.name "自分のGitHubユーザー名"
git config user.email "自分のnoreplyアドレス"
git commit --amend --reset-author --no-edit
```

直るのは、最後の commit だけです。push したあとに気づいたら、先生に知らせてください。

## Classroomでの質問のしかた

質問の前に、作業中のブランチを push しておきます。

```text
リポジトリかPRのURL：
やろうとしたこと：
起きたこと（エラー文をそのまま貼る）：
試したこと：
自分の予想：
```

## ファイル構成

```text
├── AGENTS.md                     AIへの約束（AIが読む）
├── docs/plan.md                  アプリの企画
├── .github/
│   └── pull_request_template.md  PRに書く4項目
└── src/
    ├── main.jsx                  BrowserRouter・StrictMode
    ├── App.jsx                   Route（今は / だけ）
    ├── index.css                 見た目
    ├── pages/HomePage.jsx        一覧の画面
    └── data/items.json           見本のデータ3件
```
