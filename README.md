# 「一……就……」中文句式遊戲

GitHub 永久遊戲連結：**https://angusqaq.github.io/yi-jiu-games/**

Surge 預定永久連結：**https://angusqaq-yi-jiu-games.surge.sh/**（待設定 SURGE_TOKEN 並完成首次部署後啟用）。[登入及同步設定教學](docs/surge-setup.md)

香港小學二年級及非華語學生使用的四款電子白板遊戲，支援雙人觸控。完整程式、彩繪素材、16 幀動畫、字型、粵語音檔、題庫、拼音核查及驗證程式均在此專案。

- **壽司小店**：八題圖像選詞，客人走入、答對付款、自動下一題。
- **釣魚對戰**：左右玩家組句、釣魚動畫與連對五題的大魚回饋。
- **小島生活任務**：十題生活情境，選結果後觸發 16 幀彩繪動畫。
- **小島句子列車**：五題拖放詞卡和標點。前三題為藍色「★ 初階」並有空格長度提示；後兩題為金色「★★ 高階」並使用等長空格。按詞組設置七或八節彩繪車廂，答對後同步播放 16 幀車輪和蒸氣動畫，向右駛出。

列車目前的五個完整句子：

1. 我一見到老師，就問好。
2. 我一吃完飯，就收拾碗碟。
3. 我一寫錯字，就用橡皮擦擦走錯字。
4. 我一走進圖書館，就放輕腳步。
5. 我一坐上校巴，就扣好安全帶。

全部遊戲沒有計時；暫停直接凍結，不遮擋畫面。可隨時點題號跳關、重新開始、回主頁，或直接前往全部題目的圖文重溫，逐句播放香港粵語。漢字使用粗體標楷體，詞卡粵拼使用 Times New Roman。

## 往後修改及自動部署

本 GitHub 儲存庫是唯一的遊戲原始碼及素材來源。依教師最新要求，往後直接透過 GitHub 網頁或 GitHub API 修改遠端檔案，提交到 `main`，不在教師的電腦建立 checkout、下載遊戲素材、啟動預覽伺服器或執行遊戲建置。同步更新相關題庫、圖片和讀音，讓 GitHub Actions 在雲端執行檢查及部署。`.github/workflows/pages.yml` 會建立同一份部署檔案包。設定 SURGE_TOKEN 並啟用 SURGE_ENABLED 後，main 的每次提交會同步觸發 GitHub Pages 和 Surge 的部署及檔案校驗；兩端成功後才回報完成。初次設定步驟見 [Surge 教學](docs/surge-setup.md)。保留同一個專案和連結，不另建網站，也不 force-push。

## GitHub 雲端檢查

`dist/` 是可直接在 GitHub 修改的 HTML/CSS/JavaScript 和素材。提交後，GitHub Actions 會執行 `npm run check`，由 `check.mjs` 及 `check-navigation-train.mjs` 驗證題庫、唯一答案、句子互不重複、跳題、分數、拖放交換、標點、讀音與 16 幀素材。

需要額外建置、匯出或回歸測試時，在 GitHub Actions 的雲端執行環境處理，不在教師電腦重新建立遊戲副本。

## 素材與讀音來源

粵拼參照香港中文大學《粵語審音配詞字庫》，逐字資料和來源見 `references/`，顯示時移除聲調。網站錄音為預先生成的 `zh-HK-HiuMaanNeural` 香港粵語，並非中大錄音。遊玩時不需要連接語音服務。

字型為未修改的教育部標準楷書 v5.1，來源與說明保留於 `dist/assets/font-source.txt`。其他素材通知亦保留在素材目錄。

彩繪、人物、魚兒和火車素材由內建 image_gen 依教材風格生成。生成提示詞、原圖尺寸、逐幀位置和審核紀錄保存在 `references/`。原生像素及比例保留，程式只負責取景、等比顯示與動畫排程。

「床」依教師要求統一寫作「牀」。因原教育部楷體不包含 U+7240，僅此字補用全字庫正楷體的原比例單字子集；來源及政府資料開放授權說明見 `dist/assets/kai-variant-license.txt`，讀音仍為 hei cong。

## 下載及匯出單檔離線 HTML

[下載最新離線 HTML](https://github.com/angusQAQ/yi-jiu-games/releases/latest/download/yi-jiu-games-offline.html)

離線檔包含四款遊戲、所有圖片、16 幀動畫、字型及預錄粵語，下載後不需另外的素材資料夾。

如需重新匯出，於 GitHub Actions 的雲端執行環境執行以下指令，並把成果上載到同一儲存庫的 Releases：

```sh
npm ci
npm run export:offline
npm run check:offline
```

輸出為 `exports/yi-jiu-games-offline.html`。以桌面版 Chrome 或 Edge 開啟即可。匯出檔為該次原始碼版本的快照；內嵌壓縮素材、相依程式及授權說明，不需要遊玩時的網絡連線。大型輸出檔不提交到原始碼儲存庫，可從 GitHub Releases 下載。
