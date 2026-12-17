# 葉明君 作品集網站（GitHub Pages + Pages CMS 後台）

- 網站：https://kiki20031113.github.io
- 後台：https://app.pagescms.org（用 GitHub 帳號密碼登入）

## 檔案說明
| 檔案 | 用途 |
|---|---|
| `content.json` | 全部文字、圖片路徑與設計設定（後台修改的就是這個檔案） |
| `.pages.yml` | 後台表單的設定（檔名開頭有一個點） |
| `images/` | 圖片，後台上傳的新圖片也會放在這裡 |
| `files/` | 履歷與作品集 PDF |
| `index.html`、`project.html`、`about.html`、`contact.html` | 四個頁面 |
| `css/style.css`、`js/main.js` | 版面與樣式（一般不用改） |

## 第一次設定
1. 到 github.com 註冊帳號。
2. 建立新的 repository，名稱填 `你的帳號.github.io`，設定為 Public。
3. 把這個資料夾裡的所有檔案上傳到 repository。
   用網頁上傳的話，請確認 `.pages.yml` 也有傳上去。Mac 的 Finder 預設會隱藏開頭是點的檔案，可以按 Cmd + Shift + . 顯示出來。
   如果真的傳不上去，在 GitHub 按 Add file → Create new file，檔名輸入 `.pages.yml`，再把 `pages.yml.txt` 的內容貼上存檔。
4. 到 repository 的 Settings → Pages，Source 選 **Deploy from a branch**，Branch 選 **main**、資料夾選 **/(root)**，按 Save。等 1–2 分鐘網站就會上線。
5. 到 app.pagescms.org，用 GitHub 登入，安裝 GitHub App，選這個 repository。

## 之後怎麼改
登入後台 → 點「基本資料與首頁」→ 修改 → 按 Save。大約 1 分鐘後網站就會更新。
- **作品**：新增、刪除、拖曳排序，也可以勾選「暫時隱藏」。
- **設計設定**：深色或淺色配色、強調色、標題字體、內文字體、作品列表欄數、跑馬燈與重點數字的開關。
- **圖片**：直接在後台上傳。

本機直接雙擊 HTML 檔案打不開內容是正常的，因為瀏覽器不允許這樣讀取 content.json。請用網站網址看。
