# 政大動物圖鑑 · NCCU Animal Dex

在專案根目錄執行 `python3 -m http.server 8765 --bind 127.0.0.1`，再開啟 [遊戲首頁](http://127.0.0.1:8765/)。遊戲會用 fetch 讀取 JSON，直接雙擊 HTML 可能無法載入劇情。

按「翻開我的故事」隨機抽取三花貓、流浪犬或野生動物，各佔三分之一。野生動物會再隨機決定物種。用滑鼠或 Tab 和 Enter 選擇行動。「再玩一次」會先回首頁。按「翻開我的故事」才會重新抽取路線。

## 結局圖鑑

走到結局就會自動收藏。三花貓 5 張、流浪犬 6 張，另有 7 種野生動物各 3 張，共 32 張。點選已收錄的圖片可重讀結局。

收藏使用 localStorage，儲存在目前的瀏覽器和網站來源。請使用相同網址和連接埠。清除網站資料會移除收藏。未完成的故事不會存檔。

## 維護

- data/ 沿用 cat-route 分支的三份劇情 JSON。script.js 依 choices 跳轉，並等機率抽取 randomNext。只有數字分數會顯示幸福指數。
- illustration.js 依場景 ID 和物種繪製插畫。新增結局時也需加入對應的插畫。野生動物開場標題使用「你是一隻…」以取得物種名稱。
- 字體使用[星光小熊貓幼兒體 Beta 2.1](https://github.com/cyberinkflow/StarPandaKidsFonts)，缺字時使用霞鶩文楷 TC。原始字型放在 fonts/StarPandaKidsBeta2.1.otf，已用 .gitignore 排除，其他開發者可從原作者處下載。請勿將該檔案隨專案公開散布。
