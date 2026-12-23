# 自作アプリのひな形

WebアプリケーションI 第11回の教材です。くわしい操作は、授業のスライドを見てください。

## はじめに（1回だけ）

1. GitHub の Settings → Emails で「Keep my email addresses private」と「Block command line pushes that expose my email」をオンにする。Public profile の Name に本名があれば消す。
2. **Use this template → Create a new repository** で、自分のリポジトリを Public で作る（Fork は使わない）。
3. clone して Antigravity IDE で開き、ターミナルで1行ずつ実行する。

```bash
git config user.name "自分のGitHubユーザー名"
git config user.email "自分のnoreplyアドレス"
npm ci
npm run dev
```

noreply アドレスは Settings → Emails にあります。カードが3枚出たら準備は完了です。

> 本名・学籍番号・連絡先・パスワード・APIキーは、ファイルにも commit にも入れません。

## 開発の1周

1. 左下の `main` から、新しいブランチを作る
2. 自分の考えを3行書き、AIと計画してから作る
3. 差分を全部読む
4. **＋** → メッセージ → **Commit**
5. **Publish Branch**（2回目からは **Sync Changes**）
6. GitHub で **Compare & pull request** → 4項目を書く → **Create pull request**
7. **Merge pull request** → **Confirm merge**（自分のメールが表示されたら、押さずに「はじめに」の1を確かめる）
8. 左下を `main` に戻し、丸い矢印を押す

自分の言葉で説明できないコードは、commit しません。

## 困ったとき

30分進まなかったら、次の形で Classroom に質問します。

```text
リポジトリかPRのURL：
やろうとしたこと：
起きたこと（エラー文をそのまま貼る）：
試したこと：
自分の予想：
```

### 名前とメールを直す

push の前なら、`git config` の2行をやり直してから、次を実行します。直るのは最後の commit だけです。push したあとに気づいたら、先生に知らせてください。

```bash
git commit --amend --reset-author --no-edit
```
