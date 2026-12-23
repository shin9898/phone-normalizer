# phone-normalizer 構築レポート（チケット200）

- slug: u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984
- ブランチ: maint/phone-normalizer-build-200
- 状態: **完了**（構築と自作ケースでの検証まで。bundle 作成・kit check・submit は後続の提出チケットの担当）
- 構築コミット SHA: `f8320cb1d45381ed1d11980e2446d9cec912b72f`（提出物 main.ts / main.mjs / LICENSE / README.md の最終状態）。この後のコミットはこのレポートの更新だけで、提出物は変えていない

## 段階記録

### 0. 前提確認
- setup198: `~/claude-queue/results/198.result.md` が status: done / pushed: yes / verdict PASS。worktree の HEAD は `4d1f7c1 Initial commit`、ファイルは README.md のみ（LICENSE なし）。リポジトリに CLAUDE.md は無い。
- `/usr/local/bin/gh auth status`: `Logged in to github.com account shin9898 (keyring)`、Active account: true（トークン行は除外して確認）。
- `node --version`: `v22.18.0`（`/usr/local/bin/node`、22 系。22.18 以降は main.ts をそのまま実行できると kit の RULES.txt が明記。grader は 22.23.4）。
- bundle 素材 `~/claude-queue/assets/makefun/prompt-free0.txt` と `redact.txt`: `test -e` で存在のみ確認（中身は開いていない）。

### 1. 資格情報
- `~/claude-queue/.makefun/credentials`: `test -e` で存在のみ確認 → exists。中身は開いていない。

### 2. requirements
- `GET https://make.fun/api/competitions/<slug>/requirements` → HTTP 200
- competition.status: `open`、harness: `program/v1`
- entry_fee: `null`（参加費 $0、setup198 と一致）
- deadlines.entries_close: `2026-12-25T01:00:00.000Z`（= 2026-12-25 10:00 JST、締切前）
- Deliverables（ファイル系）: `LICENSE`（OSI ライセンス）、`main.ts`（リポジトリ直下、node22）、`.makefun/owner.json`（GitHub owner がアカウントの GitHub login と違う場合のみ）
- `how_to_submit.readme_template`: **あり**（`repo_readme` チェックの対象。バッジつき README が必要）
- `how_to_submit.repo_about`: あり（GitHub About の website と topic `makefun`。GitHub 側の設定は本チケットでは変えない）

### 3. kit 再取得と bundle_sha256 照合
- `GET https://make.fun/c/<slug>/kit` → HTTP 200、application/gzip（kit.tgz の sha256: `180ae517431a5535b7e19be406ade919aecbf5bb82a431582b65b038232c89ad`）
- 展開先: `~/claude-queue/artifacts/phone-normalizer-200/kit/`（リポジトリ外）

| 取得元 | bundle_sha256 |
|---|---|
| kit 側 `kit.json` | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |
| kit 側 `competition.yaml` 冒頭コメント | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |
| サイト側 `GET /api/competitions/<slug>/kit` | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |
| サイト側 requirements `escrow.hashes.rules_sha256` | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |

→ **一致**。受付中・締切前・entry_fee null のため続行した。

### 4. 入出力形式の根拠（kit を正とした）
kit にスターター（雛形コード）は同梱されていない（`program/scorer/` は採点側、`cli/` は CLI、`harness/` は採点環境のソース）。形式は kit の `competition.yaml` rules（The task・The table・Examples）と `examples/` で確定できたため、止めずに進めた。

| 項目 | 公開ブリーフ／指示書 | kit（competition.yaml rules / examples） | 採用 |
|---|---|---|---|
| エントリポイント | Node 22 の program/v1 | リポジトリ直下 `main.ts` を Node.js 22.23.4（node:22-slim）で実行。組み込みモジュール可、リポジトリ内の別ファイルを import 可 | kit どおり |
| 入力 | 標準入力 | **`/input/<id>.in`（/input の唯一のファイル）。標準入力は閉じている** | kit: ファイル入力 |
| 出力 | 標準出力 | **`/output/<id>.out`。標準出力は採点されない** | kit: ファイル出力 |
| 行の形 | 1 行 1 番号 | ASCII、行末は LF か CR LF（CR は行の一部ではない）、1 行最大 64 文字、空行あり | kit どおり |
| 出力形式 | E.164 | 入力 1 行につき 1 行、`+` と数字だけ、または大文字の `INVALID`。空行も `INVALID` | kit どおり |
| 国番号なし | 「既定国の扱いに従う」 | 既定国は無い。**+・00・011 なしで 10 桁かつ先頭 2〜9 のときだけ北米（+1）**。それ以外の 0 始まりは INVALID、残りは「国番号＋国内番号」として読む | kit の step 3 どおり |
| 判定手順 | 記載なし | 7 段の手順（内線→文字→国際プレフィックス→国番号→トランク 0→国内番号の長さ→答え）と 46 国番号の表 | kit どおり |
| 末尾改行 | 記載なし | 比較は行単位。最終行の LF なしも合格、CR LF も可 | 各行に LF を付けて書く |

### 5. 実装
- `main.ts`（3 行・139 バイト）: コメント 2 行と `import './main.mjs';` だけ。
- `main.mjs`（116 行・4,559 バイト、組み込みの `node:fs` のみ）: `/input` の唯一のファイルを `readFileSync` で Buffer のまま読み、`indexOf(10)` で行を切り、行末の CR を外して 1 行ずつ 7 段の手順を当てる。答えは先に確保した出力 Buffer に 1 バイトずつ書き、最後に `/output/<id>.out` へ 1 回だけ `writeFileSync` する。
- 表: 46 行の表を起動時に `Int32Array` 3 本（1 桁・2 桁・3 桁の国番号で添字）へ展開。値は「許される長さのビット」＋トランク 0 の有無＋イタリア（0 始まり可）＋北米（先頭 2〜9）のフラグ。国番号は 1→2→3 桁の順に引く（表は接頭辞で重ならないので、最初に当たったものが唯一）。

#### 速度のために選んだ方式
- **main.ts を 1 行の import にした**: Node は main.ts の型を起動のたびに外し、その CPU 時間はファイルの大きさで増える。kit の competition.yaml も「同じバイト処理版を .mjs に置いて 1 行の main.ts から import すると 0.10〜0.11 秒 → 0.07〜0.08 秒」と書いている。
- **文字列を作らない 1 パス**: 行ごとの `toString`・`split`・正規表現を使わず、バイト値の比較と型付き配列の参照だけで判定する。手順 1（内線）と手順 2（文字）は、どちらで落ちても答えが INVALID で同じなので、1 回の走査にまとめた。
- **出力は 1 回だけ書く**: `Buffer.allocUnsafe((入力バイト数 + 1) × 16)` を確保（1 行の答えは最大 16 バイト: `+`・国番号 3 桁・国内番号 11 桁・LF）。ゼロ埋めをしない allocUnsafe を使う。
- 不要な依存は無い（package.json も node_modules も無い）。`WebAssembly`・`dlopen`・`.wasm`・`.node` の名前はソースに 0 件（grep で確認）。

#### エントリポイントの書き方（R11 / 167 の教訓）
`main.ts` と `main.mjs` の内容は、書く前にも書いた後にもツール結果（cat・読み返し・コマンド出力）に表示していない。Write/Edit で次のように分けて書いた。
- `main.mjs`: (1) Write — import 行と 46 国番号の表、型付き配列への展開 (2) Edit — 桁の作業配列・INVALID の定数・内線の判定 `tailOk` (3) Edit — 1 行の判定 `line`・`bad`・ファイルの読み書きとループ
- `main.ts`: (1) Write — コメント 2 行 (2) Edit — `import './main.mjs';` の行

検証はリポジトリ外の `~/claude-queue/artifacts/phone-normalizer-200/test/run.mjs` で行った。main.mjs の `/input`・`/output` を一時ディレクトリへ置き換えた写しと main.ts を一時ディレクトリに置き、`node main.ts` で実行して、kit の judge と同じ規則（CR LF 可、行末の空白・最終行の後の空行・BOM は無視）で行ごとに比べる。ソースは表示しない。

### 6. 自作ケースの実行記録（Node v22.18.0、`node main.ts`、全件 rc 0・stderr 空）

| ケース | 行数 | 期待値の出どころ | 結果 |
|---|---|---|---|
| kit ex1-brief（ブリーフの 5 例） | 5 | kit の reference | PASS（不一致 0） |
| kit ex2-rules（各段の例） | 83 | kit の reference | PASS（不一致 0） |
| kit ex3-countries（全 46 行 × 6 形、CR LF） | 276 | kit の reference | PASS（不一致 0） |
| kit p1-practice（隠しテストと同じ作り） | 52,000 | kit の reference | PASS（不一致 0、出力は reference とバイト一致） |
| 自作 32 行 × 4 形式（LF／最終行 LF なし／CR LF／CR LF で最終行 LF なし） | 32 | 手書きの期待値 | 4 形式とも PASS |
| 空入力（0 バイト） | 0 | 空の出力 | PASS |
| 乱数 50,000 行 × 5 種（seed 1〜5、CR LF 混在、末尾改行あり/なし） | 250,000 | 別に書いたオラクル `oracle.mjs` | 5 種とも PASS（不一致 0） |

自作 32 行の内訳（手書きの期待値）:
- 国番号つき: `+81 90-1234-5678`→`+819012345678`、`+81 (0)3 1234 5678`→`+81312345678`、`0081 3-1234-5678`→`+81312345678`、`011 44 20 7946 0958`→`+442079460958`、`+39 02 1234 5678`→`+390212345678`（イタリアは 0 を残す）、`+44 0 20 7946 0958`→`+442079460958`、`+353 (0)1 234 5678`、`+971 50 123 4567`、`+852 2123 4567`、`+886 (0)2 2345 6789`、`+380 44 123 4567`、`+999 123 456 789`→`INVALID`（表に無い国番号）
- 国番号なし（kit の step 3: 既定国は無く、10 桁・先頭 2〜9 だけが北米）: `(212) 555-0123`・`212.555.0123`・`212/555/0123`・前後にタブと空白のある `212 555 0123` →`+12125550123`、`44 20 7946 0958`→`+442079460958`（11 桁なので国番号＋国内番号）、`81 90 1234 5678`→`+819012345678`、`1 212 555 0123`→`+12125550123`、`090-1234-5678`→`INVALID`（トランク 0 で国が分からない）
- 区切り（空白・ハイフン・括弧・ドット・スラッシュ・タブ）: 上記の各行に混在
- 内線: `ext. 99`・`EXTENSION 123456`・`#7` は落として番号を返す。`extension`（数字なし）・`exten 5` は `INVALID`
- その他の INVALID: 空行、空白だけの行、`+` だけ、`()-./`（数字なし）、`1+44 …`（+ の前に数字）、`…;`（区切りでない文字）

オラクル `oracle.mjs` は、main.mjs とは別に competition.yaml の「The task」を正規表現と文字列操作で読んだもの。kit の 4 例すべてで reference と不一致 0 を確かめてから、乱数ケースの期待値に使った。

#### CPU 時間とサイズ（参考。make.fun の採点機とは別のマシン）
- p1-practice（52,000 行）: `/usr/bin/time -p` の user+sys で、空の `null.ts` が 0.040 秒、本実装が 0.070 秒（5 回とも同じ値）。正味 約 0.03 秒。kit が書く「.mjs に置いた 1 パスのバイト処理版 0.07〜0.08 秒（起動込み）」と同じ水準。
- 決定性: 同じ入力で 2 回実行し、出力がバイト一致（`cmp`）。
- 実行時間の上限 1.9 秒に対し、ウォール時間は p1 で 約 90 ミリ秒。

## 範囲外・後続への引き継ぎ
- **bundle 作成・kit check・署名つき submit は後続の提出チケットの担当**で、このチケットでは行っていない。提出チケットは watcher が push したこのブランチの先端で bundle と kit check を行うこと。
- setup198 の DEBT: **account_wallet（Solana wallet の連携）は未確認のまま**。本チケットは submit を含まないため止まらずに進めた。後続の提出チケットで kit check の結果により裏付けること。
- 採点時の実経路（`/input`・`/output` の実パス、Node 22.23.4）は kit check で確かめること（ローカルではパスを置き換えた写しで確認した）。
- `.makefun/owner.json` は追加していない。GitHub owner `shin9898` がアカウントの GitHub login と一致すれば不要。一致しない場合は wallet アドレスが要るため、提出チケットで確かめること。
- GitHub About（repo_about: website を bounty ページに、topic `makefun`）は本チケットでは変更していない。setup198 で website・topic・PUBLIC が設定済みと記録されている。description を実装に合わせるかは提出チケットで判断すること。
- README の末尾リンクは、テンプレートの `?ref={referral_code}` を外して書いた（紹介コードが分からないため。190 の README と同じ扱い）。

## 発見した矛盾
- **入出力**: ブリーフと指示書は標準入出力、kit はファイル入出力（`/input/<id>.in` → `/output/<id>.out`、標準入力は閉じている）。指示書の「kit のスターターとサンプルを正とする」に従い kit を採った。
- **「kit の既定国」**: 指示書は「国番号なし（kit の既定国の扱いに従う）」と書くが、kit に既定国は無い。kit の規則は「+・00・011 なしで 10 桁・先頭 2〜9 なら北米、0 始まりは INVALID、それ以外は国番号＋国内番号」。これに従った。
- **スターター**: 指示書は「kit のスターター構成」を正とするが、kit にスターターのコードは無い。エントリポイント（直下の main.ts）と入出力は competition.yaml の rules で確定できた。
- **レポートの置き場所とサイズ**: このレポートは提出リポジトリに入るため、1 MiB の上限に数えられる（現状は合計 約 20 KB で十分に収まる）。速度競争なので順位には影響しない。

## 差分とファイル一覧（`git diff --stat 4d1f7c1..HEAD`、レポート最終化前の時点）
```
 LICENSE                                    |  23 ++++++
 README.md                                  |  17 ++++-
 docs/audits/phone-normalizer-report-200.md |  54 ++++++++++++++
 main.mjs                                   | 116 +++++++++++++++++++++++++++++
 main.ts                                    |   3 +
```
最終的なファイル一覧: `LICENSE`、`README.md`、`main.mjs`、`main.ts`、`docs/audits/phone-normalizer-report-200.md`。

### リポジトリサイズ（実測）
- 提出物 4 ファイル: main.ts 139 + main.mjs 4,559 + LICENSE 1,091 + README.md 1,843 = **7,632 バイト**
- 追跡ファイル全体（`git ls-files | xargs wc -c`）: レポート最終化前で 12,391 バイト、最終化の直前（この 1 行を直す前）で 22,719 バイト。上限 1,048,576 バイトに対して十分に小さい。

## セキュリティ
- 資格情報は存在確認（`test -e`）だけで、値は読んでいない・出力していない。
- gh の認証はアカウント名と keyring の表示だけを記録した。
- submit・支払い・sandbox 設定の変更・git push はしていない。
