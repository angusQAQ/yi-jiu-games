# Surge 登入及雙網址同步

狀態：已完成登入授權及首次部署。SURGE_TOKEN 已設定，SURGE_ENABLED=true；main 每次提交都會自動部署並核對兩個永久網址。

- GitHub 永久網址：https://angusqaq.github.io/yi-jiu-games/
- Surge 永久網址：https://yi-jiu-games.surge.sh/

## 一次性登入

在可使用 Node.js 的可信任終端機執行以下指令。這些指令只處理 Surge 帳戶；遊戲專案及素材仍由 GitHub Actions 在雲端處理。

```sh
npx --yes surge@0.58.1 login --browser
```

瀏覽器開啟後，使用自己的 Surge 帳戶登入，核對頁面與終端機顯示的驗證碼，然後批准登入。

初次註冊時，依郵件完成電子郵件驗證；也可以執行以下指令取得驗證郵件：

```sh
npx --yes surge@0.58.1 verify
```

## 取得此遊戲專用的部署 Token

```sh
npx --yes surge@0.58.1 tokens add --domain yi-jiu-games.surge.sh -m "yi-jiu-games GitHub Actions"
```

將產生的 Token 填入 GitHub 的 Repository secret。密碼和 Token 不需要傳到聊天中。

1. 開啟 https://github.com/angusQAQ/yi-jiu-games/settings/secrets/actions/new 。
2. Name 填寫 `SURGE_TOKEN`。
3. Secret 貼上剛產生的 Token，再按 Add secret。
4. 完成後通知協助設定的 agent，由 agent 啟用下方的自動同步，並驗證兩個網址。

## 啟用自動同步

首次啟用前，先確認 `SURGE_TOKEN` repository secret 已存在。接著在 Repository variables 設定 `SURGE_ENABLED=true`，並執行 `Check and deploy games` 的 workflow_dispatch，選擇 main 分支及 Surge 部署選項。

```sh
gh variable set SURGE_ENABLED --repo angusQAQ/yi-jiu-games --body true
gh workflow run pages.yml --repo angusQAQ/yi-jiu-games --ref main -f surge=true
```

上述操作由已獲授權的 agent 透過 GitHub API 處理即可，不需要在教師電腦下載遊戲。未啟用時，main 的 GitHub Pages 部署照常運作，Surge 工作會略過；不能把這種狀態稱為 Surge 已上線。手動要求 Surge 部署但缺少 Token 時，工作會明確失敗。

## 往後更新

main 每次提交都先執行題庫及程式檢查，再建立唯一的部署檔案包。GitHub Pages 和 Surge 都使用該檔案包，不分別建立不同版本。流程會核對兩個網站的提交編號，以及 HTML、JavaScript 和 CSS 的 SHA256。

兩端部署及核對都成功後，才回報更新完成。若其中一端失敗，必須修復並重跑；不能把單端成功當作已同步。兩個服務有各自的部署時間，因此更新期間可能短暫出現版本差異。

永久網址固定，不使用每次改變的預覽網址。Surge 網域明確寫在 workflow 中；不要把 Surge 網域寫進 dist/CNAME，因為該檔案會影響 GitHub Pages 的自訂網域設定。

## 官方說明

- https://surge.sh/docs/guides/github-actions
- https://surge.sh/docs/cli/account
- https://surge.sh/docs/cli/reference
