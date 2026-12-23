# phone-normalizer 構築レポート（チケット200）

- slug: u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984
- ブランチ: maint/phone-normalizer-build-200
- 状態: **進行中**（段階 0〜4 完了、実装中）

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

## 実装（記録は後で追記）
