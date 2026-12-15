# 越南美食資料庫（純 HTML + CSS + JavaScript 靜態單頁式網頁）

本專案採用**純原生 HTML5、CSS3 與 JavaScript（ES6+）**開發，完全不使用 TypeScript、前端框架或建置編譯工具，可直接上傳至 GitHub 並透過 **GitHub Pages（Deploy from a branch）** 立即發布。

## 專案檔案結構

```text
.
├── index.html            # 單頁式網頁（SPA）主入口
├── .nojekyll              # 停用 GitHub Pages Jekyll 解析，確保靜態資源直接載入
├── css/
│   └── styles.css        # 純 CSS 版面、響應式格線與字體樣式
├── js/
│   ├── data.js           # 12 道北、中、南越經典美食資料庫
│   └── app.js            # Hash 路由（#/explore、#/regions、#/chart、#/favorites、#/dish/<id>）與互動邏輯
└── images/               # 本地端美食圖片與向量插畫資料夾
    ├── pho-bo.jpg
    ├── banh-mi.jpg
    ├── bun-cha.jpg
    ├── goi-cuon.jpg
    ├── banh-xeo.jpg
    ├── ca-phe-sua-da.jpg
    ├── bun-bo-hue.svg
    ├── com-tam.svg
    ├── cao-lau.svg
    ├── cha-ca-la-vong.svg
    ├── banh-cuon.svg
    └── che-ba-mau.svg
```

## 部署至 GitHub Pages 步驟（Deploy from a branch）

1. 將整個專案檔案（特別是 `index.html`、`css/`、`js/`、`images/` 與 `.nojekyll`）推送至您的 GitHub Repository（例如 `main` 分支）。
2. 進入 GitHub Repository 頁面，點擊上方 **Settings** → 左側選單 **Pages**。
3. 在 **Build and deployment** 區塊中：
   - **Source** 選擇 **Deploy from a branch**。
   - **Branch** 選擇 **`main`**（或您推送的分支名稱）與資料夾 **`/ (root)`**，接著點擊 **Save**。
4. 等待約 1–2 分鐘，GitHub Pages 即會自動發布靜態網站並提供公開網址。
