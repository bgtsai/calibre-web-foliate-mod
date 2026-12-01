# CLAUDE.md — calibre-web-foliate-mod 工作守則

給 Claude 看的：在這個 repo 工作前先讀完。互動原則另見 `bgtsai/claude-knowledge-base` 的 `01_與我互動的原則.html`。

## 原始碼在哪裡
- **唯一來源**：`src/app-ui.js`（閱讀器介面與設定）、`foliate-src/bundle.js`（foliate-js 引擎）。
- `calibre-web-foliate-mod.user.js` 是**產生出來的**：
  - 第 133 行 `BUNDLE_SOURCE`、第 138 行 `APP_SCRIPT_TEMPLATE`、第 142 行 `OPENCC_SOURCE`（v1.90.0 起，`vendor/opencc-full.js`）是整份原始碼轉成的超長字串。
  - **絕對不要讀、grep、cat、手改這三行**（太大，會塞爆對話，手改也會跟原始碼不同步）；對 user.js 下 grep 也會掃到，要查標頭用 `head`。
  - 其餘標頭（`@version` 等）可以正常編輯。

## 改版流程
1. 改 `src/app-ui.js` 或 `foliate-src/bundle.js`
2. `calibre-web-foliate-mod.user.js` 第 4 行 `@version` 往上跳（功能 → 次版號，修正 → 修訂號）
3. `python3 tools/pack.py`（只改介面可用 `pack.py app`）——@version 跟原始碼記的版本不同時，會自動把台北時間當天寫進 `src/app-ui.js` 的 `CWFM_RELEASE`（設定面板「關於」的發布日期），不要手改
4. `python3 tools/pack.py --check` 確認同步（同時會跑 `node --check`）
5. 原始碼與 user.js **一起** commit、push
6. 回報格式：【commit】、【版本】舊 → 新、raw 連結（`?v=<短SHA>&t=<日期>`）、blob 連結

## 這份程式也被 Docker 版使用
`bgtsai/calibre-web-foliate-docker` 在建置時抓這個 repo 的指定 commit 組裝閱讀器（不另存副本）。
每次在這裡改版後，要到 Docker repo 把 `Dockerfile` 的 `CWFM_MOD_REF` 改成新的完整 SHA 並推送，
流程、iOS 15 相容轉換與測試方式見該 repo 的 `CLAUDE.md`。
寫程式時留意：Docker 版會用 esbuild 轉成 safari15，並在 iPad（iOS 15.3）上執行。

## 佔位字串（外層腳本／Docker 開機段落替換）
`BOOK_ID`、`INITIAL_SETTINGS`、`INITIAL_POSITION`、`INITIAL_BOOKDATA`（v1.79，書籤＋跳轉紀錄）、`CWFM_VERSION`。
新增佔位字串時，user.js 外層的 `buildCombinedScriptSource()` 與 Docker repo 的 `build/make_reader.py` 都要一起改。

## 規格文件
大功能先寫在 `docs/`（例如 `docs/spec-v1.79.md`：閱讀進度、預覽網址、書籤、搜尋、匯出、跳轉紀錄保存）。

## 已知陷阱
- 開書流程中途若有 `await`，期間引擎的 relocate 等事件會先觸發；監聽器裡用到後面才宣告的 let/const 就會 TDZ。
  新的非同步讀取要放在「還沒掛任何監聽器」的位置（v1.79 的書籤資料是跟書檔一起下載、在還原位置前 await）。
- 函式裡用到「稍後才宣告的 let/const」要注意 TDZ：開書流程中提早觸發會丟錯（v1.76.26 修過點擊區那一處）。
- 換章節時 foliate 會重新呼叫套用設定、shadow root 裡可能同時有新舊 iframe——取目前章節一律用
  `getBookIframeDocument()`（優先走 `renderer.getContents()`）。

## 已知陷阱（補）
- 「每章掛一次」的監聽（view 的 load 事件）一定要補掛已載入的章節：有閱讀進度時開書先還原位置，第一章在掛監聽前就載入完（v1.82.2 快速鍵、v1.80 觸控都踩過）。新增前先 grep 所有 `view.addEventListener('load'`。
- 設定面板新增設定時，要一併加進 `CWFM_THEME_FIELD_KEYS`，否則存不進「設定檔」。
- 標籤小按鈕、步進器等圖示一律用 `cwfmChipIcon()`（Lucide SVG、線寬 2），不要用文字符號。

## 交接（2026-10-29 晚，v1.87.1）
- **v1.87.1**：文字書在段落中間插空白頁，CFI 偏移落在文字節點切口時解析成「前半段結尾」（空白頁前一頁底部），Firefox 跳頁／重開停在前一頁（v1.86 就有）。`cwfmTransformBook` 包 `bk.resolveCFI`，切口位置改到空白頁後面（`cwfmSkipInsertAtCut`）。ft185 加「重開回到插入點那頁」。
- **v1.87.0**：設定檔改成「目前使用中的那一組，調整自動存回」（類似瀏覽器使用者設定檔）。
  - **自動儲存**：`cwfmPrepareSettingsForSave` 跟 `cwfmBookTrack.baseline` 比對，有差就寫回 `cwfmBookTrack.ref` 指的設定檔。磁碟（覆蓋更新）鈕、內建的恢復預設值都拿掉。
  - **內建唯讀、內容完整**：`cwfmBuiltinProfileValues(id)` 每次重算全部 `CWFM_THEME_FIELD_KEYS`（DEFAULT_SETTINGS＋首次預設＋跟隨系統配色＋內建排版；圖片書另加 `CWFM_IMAGE_PROFILE_OVERRIDES`，含動畫黑色 `#000000`）。選中內建時第一次調整 → 自動建「〈內建名〉（已調整）」（重名「（已調整 2）」…）並切過去。`settings.builtinProfiles` 開書與存檔時刪掉。
  - **書指向設定檔**：`bookSettings[書] = { profile, b, t }`，同一個設定檔的書共用調整；舊的 `v` 直接丟掉（使用者定案，這些書回到「新書開啟時套用」）。指向的設定檔被刪 → 退回新書預設；刪的是使用中的 → 當場切到新書預設（`cwfmDeleteTheme`）。
  - **v1.84～85 記在書上的方向**（`b.pageDirection`）：不再寫進設定值（會污染共用的設定檔），只在 `cwfmDirOnSettings`／開書時優先；使用者在面板改翻頁方向就清掉。
  - **還原這次調整**：`openPanel` 打開設定面板 → `cwfmProfMarkStart` 記起點；面板開著時切換設定檔 → 起點改成切換當下；關面板清掉。有調整時兩處顯示：設定檔區塊標籤列下方淡橘狀態列〔還原〕＋選中標籤橘點、標題列關閉鈕左邊〔還原這次調整〕。從內建自動建立的副本 → 還原＝切回內建並刪副本（`cwfmRestoreProfileSession`）。
  - **介面狀態不納入設定檔**（使用者定案）：分組收合、取色器模式、目錄篩選維持全域；素材庫（自訂配色、字型記憶、上傳字型）共用；語言、錯誤紀錄只留在這台裝置。
  - **標籤前置圖示 14px**（設定檔與配色的內建標籤）；選中＝`.cwfm-keychip-selected` 藍框。
- **測試**：Docker repo `test/reader/ft187.py`（新）；ft182、ft184、ft186 已改成新語意。圖片書改用 `test/reader/make_image_epub.py` 現場產生（ft184～187 預設，`CWFM_EPUB` 仍可指定真書）。
- **待使用者實機確認（iPad，Docker）**：動畫 E、圖片書兩欄／右翻、虛擬頁、文字書書名頁（v1.86 留下）；v1.87 的自動存回與還原。
- **之後再議**：面板上顯示「這本書有自己的設定／還原」（v1.87 已有「這次調整」的還原，跨開書的還原仍未做）。
- **NAS 更新**：`bgtsai/synology-docker-update`（見知識庫 14 號第 11 節）。
- **知識庫**：v1.87.0～.1 已歸檔（03 v1.47 第 ⑱ 節、29 v1.12 第 ㉘ 節、31 v1.19）。handoff 分支已整個重建（真書清掉）；GitHub 上舊 commit `baf968f` 仍可用 SHA 打開（私人 repo），使用者決定先不送 Support 清除。

## 交接（2026-11-03，v1.88.0）
- **① 滑桿**：停頓即重排（`CWFM_SLIDER_PAUSE_MS` 280，取代 v1.86 限頻）；按住時設定面板 `.cwfm-panel-peek`（opacity 0.05）；`pointerType==='touch'` 改用放大版刻度尺 `cwfmSliderMagnify()`（掛 body；相對拖動、每格 `CWFM_MAG_STEP_PX` 12、兩側不夠自動縮、刻度太密每 k 格一條、標最小／最大／預設＝`DEFAULT_SETTINGS[key]`；改值走原滑桿的 input／change）。滑鼠／觸控板維持原生拖動（使用者定案）。滑桿列與 − ＋ 關掉選取與長按選單（iOS 放大鏡會送 touchcancel 打斷連續加減）。`window.__cwfm.applyCount` 給測試數重排次數。
- **② 觸控放大**：`CWFM_PANEL_ZOOM`（觸控 1.3、電腦 1）套在 `.cwfm-fields-wrap` 的 `zoom`；`applyPanelAutoLayout` 寬高都乘倍數（offsetHeight 是未放大值，三瀏覽器實測 gBCR／offset＝1.3）。標題列不放大（跟工具列切齊）。觸控目標至少 44×44：`@media (pointer: coarse)` 用透明 `::after` 撐大（放大內容裡寫 34px＝44÷1.3，`--cwfm-hit`），select 撐高。
- **③ 預設值**：`CWFM_BUILTIN_COMMON`（文字書與圖片書都套）工具列自動隱藏開、點擊區提示關；圖片書動畫顏色改回 AUTO。分組沒有收合紀錄時預設收合，只有「設定檔」「翻頁設定」「教學」展開（`beginGroup(title, defaultCollapsed = true)`）。⚠ 03 第 ⑰ 節「點擊區預設要顯示出來」待改寫（改由教學說明）。
- **④ 首次教學** `cwfmTutorial()`：三步（工具列自動隱藏→設定檔→顯示視覺提示），SVG mask 挖空＋框線＋說明卡（貼最後一個目標：下→上→旁邊→都放不下固定畫面底部）；〔跳過〕〔下一步〕〔確定〕、Esc／Enter；`settings.tutorialSeen`（`CWFM_TUT_VERSION`，升級使用者也看一次）；目標用 `data-cwfm-tut`。設定面板新分組「教學」（錯誤紀錄與關於之間）〔重新看教學〕＝`window.__cwfm.startTutorial()`。
- **測試開關**（只給自動化測試）：sessionStorage `cwfm-no-tutorial`（擋自動教學）、`cwfm-test-legacy-defaults`（沿用 v1.87 預設讓舊測試點得到）；Docker 的 `test/reader/build.sh` 預設兩個都設，測試裡先設 `cwfm-tut-test`／`cwfm-v188-test` 就不設。新測試 `test/reader/ft188.py`；ft187 改成動畫 AUTO。
- **v1.88.1**：iOS 15 Safari 在 `zoom` 裡的 `getBoundingClientRect()` 回報沒乘倍數的值（教學框與放大版滑桿偏左上、變小，iPad 實機回報）。新增 `cwfmVisRect(el)`：用 gBCR 高度 ÷ offsetHeight 判斷，比例 ≈1 時座標乘回倍數（`window.__cwfm.visRectFix()` 看判斷結果）；教學與放大版滑桿改用它。無頭瀏覽器都是新版行為，用改寫 `getBoundingClientRect` 的模擬驗證過。
- **v1.88.2**：教學加第 4 步（「隨時可以重看」，指「教學」分組）；教學期間只展開設定檔、翻頁設定、教學三組（`CWFM_TUT_OPEN_GROUPS`），結束還原使用者原本的展開／收合（只改畫面、不存檔）。`CWFM_TUT_VERSION` 不加（目前只有使用者自己在測）。
- **v1.89.0 字階與間距（觸控照 iOS、電腦照 macOS；只靠字級與顏色分層，不靠字重——很多字型沒有粗體）**：`--cwfm-fs-title/group/body/label/small/mini`（電腦 15／13／13／13／12／11，觸控 20／17／17／17／15／13）；分組標題＝項目名稱同級（使用者定案）。拿掉 v1.88 的 `zoom`（連 SVG 線條一起放大），`CWFM_ICON_SCALE` 只放大圖示尺寸；`cwfmVisRect` 變回直接 gBCR。觸控覆蓋整段放在樣式表最後（才蓋得過後面同權重規則）；觸控控制項照 iOS（開關 51×31、調整器 34、把手 24、標籤高 40、可點 44）；間距以 4px 為格、欄寬 360／欄距 28／分組間 28（JS `MASONRY_*` 同值）。圖示：顏色＝旁邊文字、線條＝文字筆畫（字級 × 0.085，`vector-effect: non-scaling-stroke`）、`CWFM_CHIP_ICON_OPTICAL` 視覺補償大小與上下（量法：4 倍截圖，背景取圖示左邊的標籤底色）。取色器分頁：數值框 觸控 26：35（＝電腦 20：27）。項目名稱主文字色、說明灰。教學〔跳過〕／Esc 跳到最後一步。
- **偶發錯誤（引擎）**：`Cannot destructure property 'style' of 't2'`，堆疊在 foliate paginator `columnize` → `document.documentElement` 為 null（render 時 iframe 文件已經不在）；目前只在測試的 `reload()`／並行時出現。
- **待使用者實機確認（iPad）**：長按滑桿與 − ＋ 還會不會跳放大鏡、原生滑桿有沒有被擋住不跟著手指跳、1.3 倍大小、觸控目標、教學在 iPad 上的位置。

## 交接（2026-12-01，v1.89.1～v1.92.0）
- **v1.89.1**：觸控點標籤（44px 可點範圍不吃掉點擊）、字型「不指定」、連字預設關、書本行內 px／pt 字級換成 em（`cwfmRelativizeInlineFontSize`）。測試 Docker `ft189.py`。
- **v1.90.0**：閱讀器端簡轉繁（opencc-js，`CWFM_OPENCC_SOURCE` 以字串嵌入、開關打開才 `new Function`）。開書時決定 `cwfmS2TOn`，章節 load 與 `createDocument`（搜尋）都轉；中途切換就重新載入頁面。測試 `ft190.py`。
- **v1.91.0**：書檔快取（ETag 條件下載、304 用快取）。測試 `ft191.py`。
- **v1.92.0**：
  - 簡繁轉換獨立分組「簡繁轉換」（排版後、版面前，預設收合）：開關「啟用轉換」（`convertS2T`，跟設定檔走）＋方式選單 `convertMode`（`CWFM_CONVERT_MODES`：s2t／s2tw／s2twp／t2s／tw2sp，預設 s2twp；**所有書共用，刻意不進 `CWFM_THEME_FIELD_KEYS`**，使用者定案）。開關關掉時選單變灰。`cwfmS2TOn` 現在是 false 或方式代號。轉換表改 `vendor/opencc-full.js`（opencc-js 1.4.2 full，兩個方向，只比 cn2t 多約 95 KB）；Docker `make_reader.py` 跟著改讀這個檔。
  - 修正：文字書切到「圖片書」設定檔（翻頁方向改變 → `cwfmReflowAtCurrent` → `cwfmInvalidate` 把引擎 `#l` 設 -1）時，`getCFI` 讀 `sections[-1]` 丟錯、接著「[cwfm:marker] 對位失敗」（v1.89.0 起 iPad 錯誤面板 ⚠）。引擎 `#l < 0` 時 `#Gd` 不送 relocate、onExpand 不重新定位、`getContents` 回 []、`getVisibleRange` 回 null；app 的 `cwfmResolveAnchor` 解析鎖定值失敗改成略過。
  - 測試：Docker `ft192.py`（新）、`ft190.py`／`ft182.py`（分組順序）跟著改。
- **待使用者回報**：Calibre-Web 會話保護（介面寫「粗體」＝強）與 Kepubify 路徑（知識庫 31 號待辦）；iPad 上的 ⚠ 是否就是切到圖片書那條路。
