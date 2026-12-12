# 霧嶼餐酒館 L'Île de Brume — 靜態形象官網

這是一個專為 **GitHub Pages** 設計的純靜態多頁面義法 Bistro 餐廳網站（零建置工具、原生 HTML + CSS + JavaScript）。

## 檔案結構

- `index.html`：首頁（全幅主視覺、主廚哲學、本季精選三道料理、空間預覽與訂位 CTA）
- `menu.html`：主廚菜單頁（支援五大料理分類切換，以及主廚推薦、奶蛋素、無麩質、避開堅果/甲殼類篩選）
- `story.html`：品牌故事與主廚介紹頁（品牌理念、食材溯源小農、6 格空間與料理燈箱攝影牆）
- `reserve.html`：線上訂位與交通頁（互動表單一鍵生成預約摘要、預填訊息開啟 LINE 官方帳號或複製文字）
- `assets/css/style.css`：全站深色暖調奢華 Bistro 設計系統與響應式樣式
- `assets/js/main.js`：菜單資料、篩選邏輯、燈箱互動與 LINE 訂位訊息產生器
- `assets/images/`：客製化餐廳空間、料理與主廚攝影素材
- `.nojekyll`：告知 GitHub Pages 直接提供靜態檔案，不經 Jekyll 編譯

---

## 如何替換為您的真實餐廳資料

1. **修改 LINE 官方帳號 ID、電話與地址**：
   開啟 `assets/js/main.js`，修改最上方的 `RESTAURANT_CONFIG`：
   ```js
   const RESTAURANT_CONFIG = {
     brandName: "您的餐廳名稱",
     lineOfficialId: "@your_line_id", // 務必保留 @ 符號
     phone: "02-xxxx-xxxx",
     address: "您的餐廳地址",
   };
   ```
2. **增減菜色與價格**：
   同樣在 `assets/js/main.js` 的 `MENU_ITEMS` 陣列中新增或編輯物件即可，`menu.html` 會自動渲染。
3. **替換照片**：
   將您的真實照片覆蓋到 `assets/images/` 內對應檔名即可（建議 4:3 或 16:9 橫式高解析照片）。

---

## 部署到 GitHub Pages 步驟

1. **建立 GitHub Repository**：
   登入 GitHub，建立一個新的公開 Repository（例如 `bistro-website`）。
2. **上傳檔案到 GitHub**：
   在專案資料夾內開啟終端機執行：
   ```bash
   git init
   git add .
   git commit -m "Initial restaurant website"
   git branch -M main
   git remote add origin https://github.com/<您的帳號>/<repo名稱>.git
   git push -u origin main
   ```
   *(若尚未安裝 Git，也可以直接在 GitHub 網頁點選 `Add file` → `Upload files`，把整個資料夾內容拖曳上傳。)*
3. **開啟 GitHub Pages**：
   - 進入該 Repository 的 **Settings** → 左側選單 **Pages**
   - 在 **Build and deployment** 的 **Source** 選擇 `Deploy from a branch`
   - **Branch** 選擇 `main`，資料夾選擇 `/ (root)`，按下 **Save**
   - 等待約 1～2 分鐘，頁面頂端就會出現您的網址：`https://<您的帳號>.github.io/<repo名稱>/`
