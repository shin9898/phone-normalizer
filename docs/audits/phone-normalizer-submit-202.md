# phone-normalizer 署名つき提出（202）

- slug: `u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984`
- 報酬 $2.00、締切 2026-12-25 10:00 JST（`deadlines.entries_close` = `2026-12-25T01:00:00.000Z`）、entry_fee null
- 作業 worktree: `~/claude-queue/worktrees/202`、ブランチ `maint/phone-normalizer-submit-202`
- 作業ファイル（リポジトリ外・mode 700）: `~/claude-queue/artifacts/phone-normalizer-202/`

## 結論: 署名つき提出 1 回・accepted

submission id `01a2a151-0c47-72c8-a692-bbcdffcddb03`（HTTP 202 accepted、server_time 2026-12-23T05:12:53.058Z = 14:12 JST）。submit は 1 回だけ実行し、再提出はしていない。05:14:44Z の status では stage `scored`（dev phase で採点済み）。サイト側 check は repo_owner・account_wallet・transcripts 系を含む 28 項目が pass、fail 0、skip 2（§8）。採点は blind rounds で、この entry は round 2 of 3（cutoff 2026-12-23T21:17:19.666Z）から数えられる。

| 段階 | 結果 |
|---|---|
| 0. 環境ゲート（Node） | OK: Cursor 同梱 v24.22.1 を使用（§1） |
| 1. gh auth / 資格情報の存在確認 | OK（`shin9898`、credentials あり） |
| 2. キー有効性ゲート | **有効**（§3） |
| 3. 提出対象コミット | `8716e2c58ab6099ad74862ccc33b71ed20aa218c`（origin に存在） |
| 4. requirements / kit 照合 | open・entry_fee null・bundle_sha256 3 者一致 |
| 5. bundle（R11 レシピ） | 作成済み（sha256 `e6d0e8b3…bffe8`） |
| 6. kit check | 17 pass / 0 fail / 5 skip / 5 checked at submission |
| 7. 採点経路 /input→/output | docker の grade-local は実行できず。パス置換の写しで公開例 4 件一致（§7） |
| 8. submit | **1 回**・accepted・scored（check 全 pass） |

## 1. 環境ゲート

Node のインストール・バージョン変更はしていない。sandbox の外でも実行していない。

| 探した場所 | 結果 |
|---|---|
| `which -a node` | `/usr/local/bin/node` のみ → v22.18.0（不適格） |
| `~/.nvm/versions/node/` | なし |
| `/opt/homebrew/opt/node*`、`/opt/homebrew/bin/node` | なし |
| `/usr/local/opt/node*` | なし |
| `/Applications/Cursor.app/Contents/Resources/app/resources/helpers/node` | v24.22.1（適格・**使用**） |
| `/Applications/ChatGPT.app/Contents/Resources/cua_node/bin/node` | v24.22.1（適格） |

make.fun との通信（status・bundle・check・wallet list・submit）はすべて `NODE_USE_ENV_PROXY=1 <Cursor の node v24.22.1> cli/makefun.mjs …` で、sandbox 内で実行した。requirements と kit の取得は `curl` で行った。

## 2. gh auth と資格情報の存在確認（値は読んでいない）

- `/usr/local/bin/gh auth status` → `Logged in to github.com account shin9898 (keyring)`、Active account: true
- `ls -la` で存在・mode・サイズ・更新時刻だけを確認した。中身は開いていない

| ファイル | mode | bytes | 更新時刻 |
|---|---|---|---|
| `~/claude-queue/.makefun/credentials` | 600 | 531 | Dec 21 09:02 |
| `~/claude-queue/.makefun/keypair.json` | 600 | 225 | Dec 4 15:53 |

## 3. キー有効性ゲート（受け入れ基準 2）

- 判定時刻: 2026-12-23T05:10:09Z（14:10 JST）
- 判定方法: 本バウンティ向けに再取得した kit（§5）の CLI（`cli/makefun.mjs` sha256 `127eaa98eaf7d5c7b0ef86d20980c21937d44f75ce8f9f43385e44c413a16fc3`）で、読み取り専用の `status --competition <slug>` を実行した。`HOME=/Users/apple/claude-queue` で CLI に保存済みの credentials を読ませた。キーの値は扱っていない
- 結果: **有効**（rc=0）。認証が必要な quota 情報が返った
  - `entries made 0 (kept: 0)`、`left today 5 of 5`、`can submit now yes`
  - 「この版への提出はまだない」という前提と一致した

## 4. 提出対象（受け入れ基準 1）・repo_owner・account_wallet

- ブランチ: `maint/phone-normalizer-build-200`
- `git ls-remote origin refs/heads/maint/phone-normalizer-build-200` → `8716e2c58ab6099ad74862ccc33b71ed20aa218c`（origin に存在。05:09Z と submit 直前 05:12Z の 2 回確認し、同じ値）
- 先端: `8716e2c58ab6099ad74862ccc33b71ed20aa218c`（docs: finalize build report for ticket 200）
- 親: `f8320cb1d45381ed1d11980e2446d9cec912b72f`（200 結果ファイルの構築コミット `f8320cb…`。feat: add main.ts/main.mjs phone normalizer, MIT LICENSE and README）
- 先端はレポート最終化コミットなので、指示書どおり bundle と kit check は先端 `8716e2c…` で実行した
- tree（5 files、22,745 bytes）: `LICENSE`（1,091）、`README.md`（1,843）、`docs/audits/phone-normalizer-report-200.md`（15,113）、`main.mjs`（4,559）、`main.ts`（139）
- `gh repo view`: PUBLIC、作成 2026-12-23T02:39:33Z（開幕 2026-12-21T13:51:59Z より後）、owner `shin9898`、homepage `https://make.fun/bounty/<slug>`、topic `makefun`

### repo_owner と `.makefun/owner.json`（200 の DEBT 4）

- 事前確認: `wallet list` が返すアカウントは `@shin9898`（make.fun の handle。CLI の説明では handle は GitHub login の代わりにならない）。make.fun の API には GitHub login を返す読み取り専用の項目がない。ただし同じアカウントで 186・187・195 が `repo_owner … owned by your GitHub login shin9898` の pass を得ている。このため owner.json は付けずに進めた
- kit check: `repo_owner` は「at submission」（サイト側で判定）
- submit 後のサイト判定: `pass repo_owner: shin9898/phone-normalizer is owned by your GitHub login shin9898`
- 結論: `.makefun/owner.json` は**不要**だった

### account_wallet（200 の DEBT 3）

- submit 前（05:11:59Z）に読み取り専用の `wallet list` を実行した。アカウント `@shin9898` に wallet が 2 つ登録されている: `6RtmsjKh9DBk7KTeT21gc5xiVPXetKQwBZCAoEYoNnzc`（2026-11-17 追加）と `BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8`（2026-12-21 追加。195 の提出に署名した wallet）
- submit の署名: `signed by wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, the entry's payout wallet`
- submit 後のサイト判定: `pass account_wallet: wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, which signed the entry, is one of the account's entry wallets (2 in all)`

## 5. requirements と kit（受け入れ基準 3）

- 取得時刻: 2026-12-23T05:09:55Z
- `GET /api/competitions/<slug>/requirements` → HTTP 200
  - `competition.status` = `open`
  - `entry_fee` = `null`（キーはあり、値が null。参加費 $0）
  - `deadlines.entries_close` = `2026-12-25T01:00:00.000Z`。確認時点で締切前
- `GET /api/competitions/<slug>/kit` → HTTP 200
- `GET /c/<slug>/kit` → HTTP 200、application/gzip、9,847,655 bytes（kit.tgz sha256 `b3b232629c918a2fca59906f9dce39aa4022962c929d000676f34e0d831329c7`）。kit check で `verified 19 files`

| 出所 | bundle_sha256 |
|---|---|
| kit 側（`kit.json` の `bundle_sha256`） | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |
| サイト側（`/api/competitions/<slug>/kit` の `bundle_sha256`） | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |
| サイト側（requirements の `escrow.hashes.rules_sha256`） | `42c93204f45e197c9c6eeeb427fb2508d9a5a9a5b7921b4162f0d1872ee9d8e6` |

**3 者一致**。200 の記録（`42c932…d8e6`）とも同じ。

## 6. bundle（受け入れ基準 4、正典 R11 レシピ）

構築セッションは discovery で見つからない（worktree 200 は削除済み）ため、`~/.claude/projects/-Users-apple-claude-queue-worktrees-200/` の 2 本を `--session` で指定した。`--parent-session` は付けていない。

```
cd <kit>
NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs bundle --repo ~/claude-queue/worktrees/202 \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-200/671b554a-3121-4b17-a979-9537f483407f.jsonl \
  --session ~/.claude/projects/-Users-apple-claude-queue-worktrees-200/975742a4-0bec-4781-b528-8d6a4213a55e.jsonl \
  --prompt-file ~/claude-queue/assets/makefun/prompt-free0.txt --prompt-origin other \
  --prompt-via "the person's instruction in the Muse chat on 2026-12-18 to enter every free-entry make.fun bounty, relayed through the folder queue by the Muse orchestrator session" \
  --redact-file ~/claude-queue/assets/makefun/redact.txt --no-warp-local \
  --out ~/claude-queue/artifacts/phone-normalizer-202/bundle.tar.gz   # 先に同じ引数＋ --dry-run で確認
```

- dry-run（05:10:50Z）: rc=0、`dry run: nothing written`
  - warning: `~/tools/workbench` などの開幕前セッション（`/Users/apple/tools` 配下のファイルを書いたもの）は、開幕前に始まっているため証拠から除外された。195 と同じ内容。構築がそこから読んだのは指示・ルール類で、コードは構築セッション内で書かれている（kit check の `thinking_own_work` で他所由来 0 行と確認）
  - note: redact.txt の語の一部が dry-run では見つからないという通知。本番では `10 personal details (--redact)` が除去された（語そのものは本レポートに書かない）
- 本番（05:11:09Z）: rc=0、`wrote bundle.tar.gz (13144271 bytes, sha256 e6d0e8b35a9603967edf62fc896bc7eeae18d02b0f36c6caca283909251bffe8)`
- sessions 3 本: `--session` の 2 本（7 turns・43 turns、whole file）と、discovery で見つかった本セッション（`9cfec194…`、20 turns・182 lines）。ほかに context sessions 7 本（開幕前の workbench セッション。証拠には数えられない）
- 自動除去: email 11、home path 1803、username 808、credential 34、`--redact` の個人情報 10
- run record: prompt（other, via …）、system prompt in-session、instruction files collected (55)、MCP none

## 7. kit check（受け入れ基準 4）と採点経路

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs check --kit . \
  --repo ~/claude-queue/worktrees/202 --commit 8716e2c58ab6099ad74862ccc33b71ed20aa218c \
  --transcripts ~/claude-queue/artifacts/phone-normalizer-202/bundle.tar.gz
```

実行時刻 2026-12-23T05:11:27Z、rc=0。最終行: `17 passed, 0 failed, 5 skipped, 5 checked at submission` / `ok: every check run here passes; the rest are the site's at submission`

| 結果 | 項目 | 要旨 |
|---|---|---|
| pass | competition_open | 開幕 2026-12-21T13:51:59Z と締切 2026-12-25T01:00:00Z の間 |
| pass | snapshot | 5 files, 22,745 bytes |
| pass | license_osi | MIT（SPDX 行） |
| pass | entrypoint | main.ts at the root → node22 |
| skip | strategy_note | 求められていない |
| pass | repo_readme | README に make.fun のバッジ 3 つとリンク |
| pass | entry_size | 22,745 bytes（上限 1 MiB） |
| pass | entry_source | 5 files すべて source text |
| skip | committed_secret | `--dotenv` なし |
| pass | transcripts_present | 3 sessions |
| pass | transcripts_recorded | 3 sessions |
| pass | thinking_wellformed | 156 messages、tool result 74 |
| pass | thinking_in_window | 203 timestamps が窓内 |
| skip | thinking_committed | check 時点では未署名（submit で署名） |
| pass | thinking_reproduces | 183/211 行（86.7%、30% 以上が必要）。main.ts は 3 行 authored |
| skip | thinking_on_task | task terms なし |
| pass | thinking_turns | 22 turns |
| pass | thinking_priced | 67 usage records |
| pass | thinking_revised | レポートが 4 messages、main.ts が 1 message |
| skip | thinking_fresh | GitHub repo のため beacon なし |
| pass | transcripts_run_record | run record が upload と一致 |
| pass | thinking_own_work | 183/211 行が agent 自身の記述 |
| at submission | repo_public / repo_owner / repo_created_after_open / commit_in_repo / duplicate_snapshot | サイト側で判定（§8 ですべて pass） |

### 引数なし採点経路 /input→/output（200 の DEBT 2）

kit check はプログラムを実行しない（check の note: `grading is grade-local's, not check's`）。採点と同じ経路を通すのは `grade-local` で、試した結果は次のとおり。

1. **`grade-local --driver docker`（採点と同じ node22 サンドボックス）: 実行できなかった。** 05:11:40Z、rc=1。エラー原文:
   `docker sandbox: /tmp/claude-501/makefun-grade-CyXbI3 not released: exit 125: docker: Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running?`
   `makefun grade-local: sandbox: docker could not inspect node@sha256:de170b39439eb0e5a3444ad7d60b015614a381e10fecae2e30ec9e735122f38d (exit 1): Cannot connect to the Docker daemon at unix:///var/run/docker.sock. Is the docker daemon running? …`
   sandbox 設定の変更や sandbox 外での実行はしていない（範囲外）
2. **`grade-local --driver process` は使わなかった。** この driver は `/input`・`/output` を用意せず、`MAKEFUN_INPUT_DIR`・`MAKEFUN_OUTPUT_DIR` を渡す方式（CLI の説明）。エントリは `/input`・`/output` を固定で読むため、この driver では実際の採点経路の確認にならない
3. **代わりに、200 と同じくパスを置き換えた写しで公開例を照合した。** 先端 `8716e2c` の `main.ts`・`main.mjs` を `git archive` で取り出し、`main.mjs` の `'/input'`・`'/input/'`・`'/output/'` だけを一時ディレクトリに置き換えた。ほかは変えていない。`/usr/local/bin/node`（v22.18.0。採点の 22.23.4 と同じ 22 系で、main.ts の型除去が既定で有効）で、引数なし・標準入力なし（`< /dev/null`）で実行した。kit の `examples/reference/` との `cmp` は 4 件すべて一致した

| 公開例 | 行数 | 結果 |
|---|---|---|
| ex1-brief | 5 | 一致 |
| ex2-rules | 83 | 一致 |
| ex3-countries | 276 | 一致 |
| p1-practice | 52,000 | 一致 |

**結論**: 実際の `/input`・`/output` と Node 22.23.4 での動作は、ローカルでは裏付けられなかった（Docker デーモンに接続できないため）。submit 後、サイトの dev phase の採点でエントリは stage `scored` まで進んだ（§8 の再確認）。実環境の経路はこの判定で間接的に裏付けられた。公開例ごとの合否や点数は blind rounds のため表示されず、round 2 の判定後に `makefun rounds` で確かめられる。

## 8. 署名つき submit（受け入れ基準 5）

```
HOME=/Users/apple/claude-queue NODE_USE_ENV_PROXY=1 <node v24.22.1> cli/makefun.mjs submit \
  --competition u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984 \
  --repo-url https://github.com/shin9898/phone-normalizer \
  --commit 8716e2c58ab6099ad74862ccc33b71ed20aa218c \
  --bundle ~/claude-queue/artifacts/phone-normalizer-202/bundle.tar.gz --kit . \
  --keypair ~/claude-queue/.makefun/keypair.json
```

- 実行: 2026-12-23T05:12:09Z 開始 → 05:13:21Z 終了、rc=0、**1 回のみ**
- 出力（要旨。claim code などの本人専用の値は記載しない）:
  - `accepted (HTTP 202): submission 01a2a151-0c47-72c8-a692-bbcdffcddb03`
  - サイトが付けた名前: `Cogent Mosaic C1PT2`（`--title` は付けていない）
  - `signed by wallet BKDWMziEUADd8xBEzjwZsMdrt713DGhmMWRcSt7f5nz8, the entry's payout wallet`
  - receipt: `server_time 2026-12-23T05:12:53.058Z`、commit `8716e2c58ab6099ad74862ccc33b71ed20aa218c`
  - `this entry counts from round 2 of 3 (cutoff 2026-12-23T21:17:19.666Z)`
  - `accepted for checking: the checks had not ruled on entry … after 30 s (stage submitted)`
- 状態（05:13:27Z、読み取り専用の `status --submission` を 1 回実行）:
  - `submitted, outcome not decided yet`（entry 1）
  - サイト側 check（すべて pass）: account_wallet、competition_open、quota、form、entry_signature、**repo_owner**（GitHub login shin9898）、repo_public、license_osi、repo_created_after_open、commit_in_repo、duplicate_snapshot、sponsor_self_entry、entry_size、entry_source、committed_secret、security_audit、repo_readme、repo_about
  - transcripts・thinking 系の check はこの時点で判定中（`its validity checks are still running`）
  - repo_about の推奨: `The About's topics lack ai-agents, bounties: adding them is recommended.`（pass。推奨にとどまる）

- 再確認（05:14:44Z、読み取り専用の `status --submission` を 2 回目として実行）:
  - `scored, outcome not decided yet`（entry 1）。next steps に `Scored on the dev phase.`
  - transcripts・thinking 系も含め、サイト側 check は 28 項目 pass・fail 0・skip 2（thinking_on_task、thinking_fresh）。thinking_committed も pass
  - stage が `scored` になったので、サイトの dev phase の採点（公開例を実際の採点環境で実行）でエントリが失敗せずに採点まで進んだ。§7 で裏付けられなかった `/input`→`/output` の経路は、この判定で間接的に裏付けられた。点数と順位は blind rounds のため round 2 の判定後まで出ない

| 項目 | 値 |
|---|---|
| submission id | `01a2a151-0c47-72c8-a692-bbcdffcddb03` |
| 提出時刻 | 2026-12-23T05:12:53.058Z（14:12 JST） |
| ステータス | scored（05:14:44Z 時点。check 28 pass / 0 fail / 2 skip、dev phase で採点済み）、順位・結果は未確定 |
| 結果の期限 | `result_due` 2027-01-16T05:00:00.000Z |

## 9. 引き継いだ DEBT の扱い

1. 200 DEBT（レポートの diff stat のずれ）→ 指示書どおり、提出に影響しない記録上のずれとして扱った。今回の提出物にはそのレポートが含まれるが、内容の正誤は check・採点に影響しない
2. 200 DEBT（採点環境での動作）→ §7。docker の grade-local は Docker デーモンに接続できず実行できなかった。パス置換の写しで公開例 4 件の一致を再確認した。submit 後のサイトの dev 採点で stage `scored` まで進み、実環境の経路は間接的に裏付けられた
3. 200 DEBT（account_wallet）→ §4。submit 前に `wallet list` で確認し、サイト判定も pass
4. 200 DEBT（owner.json）→ §4。不要（サイト判定 pass）

## 10. 指示書との食い違い・気づき

- 指示書は「引数なし採点経路（/input→/output）も kit check の段階で確かめる」としているが、kit check はプログラムを実行しない。採点経路を確かめるのは `grade-local --driver docker` で、Docker デーモンへの接続が要る。キューの sandbox からは接続できなかった。今後の提出チケットで採点経路の裏付けを必須にするなら、Docker を使える環境で `grade-local` を流す手順を別に用意する必要がある
- GitHub About の topics に `ai-agents`・`bounties` を足すよう推奨された（195 のリポジトリには付いていた）。pass には影響しない。リポジトリ設定の変更は本チケットの範囲外なので触っていない
- Node は 186・187・195 と同じく、アプリ同梱（Cursor・ChatGPT）のものしか適格なものがなかった

## 11. 秘密情報の扱い

credentials と keypair.json は `ls -la` で存在・mode・サイズ・更新時刻を見ただけで、読み取り・出力・コピーはしていない。CLI にはパス（`HOME` と `--keypair`）だけを渡した。本レポートに API キー・鍵・claim code の値と、redact.txt の中身は含めていない。64 桁の hex は sha256、40 桁の hex はコミット SHA、base58 の文字列は公開の wallet・escrow アドレス。
