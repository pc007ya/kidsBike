# kidsBike｜兒童車設計室

獨立的 16 吋兒童車 Three.js 外觀配置工具。借用 TSMC_LEGO 的淺色型錄、車型選擇列和「左模型、右調整」展示結構，未變更樂高專案。 選配流程參考 [BMW 台灣訂製器](https://www.bmw.com.tw/zh/configurator.html)：上方步驟、持續顯示的車輛展示區、依步驟切換的選配面板。

- 三款車型各有輪距、車架線條、前叉、輪胎、把手與傳動／煞車的幾何設定。
- 車架、手把套、坐墊與踏板可分開配色，也可用色盤自選顏色。
- 貼標可換圖案、輸入最多 12 字，或取消。鈴鐺與左右一對輔助輪可分開開關。
- 滑鼠或觸控可旋轉與縮放；有側視、重設、放大展示和自動旋轉。配置儲存在瀏覽器，可複製連結。
- 靜態檔案自帶 Three.js，不使用 Firebase、CDN、帳號系統或後端。建議 WebGL 2 瀏覽器。

## 原廠資料與模型精度

- Trek [Precaliber 16](https://www.trekbikes.com/us/en_US/bikes/kids-bikes/kids-hybrid-bikes/precaliber/f/F427-1/precaliber-16/28292/)，輪距 713 mm。
- Specialized [Riprock Coaster 16](https://www.specialized.com/us/en/riprock-coaster-16/p/200228)，輪距 707 mm；後倒踩煞車、粗胎、BMX 把。
- Giant [Animator F/W 16 台灣規格 2024](https://static.giant-bicycles.com/pdf/giant-animator-f-w-16-zh-tw-3337.pdf#page=1)，輪距 738 mm；前、後 V 煞。

輪距與公開幾何數據作為基底。未公開的管型截面、接頭、鏈罩、配件固定構造和部分裝配尺寸為原創外觀示意。色票是使用者設計選項，不是原廠色號。無原廠圖庫或標誌；相容性、安裝與安全性未驗證。

## 啟動與部署

在此目錄執行 `python3 -m http.server 8000` 並用瀏覽器開啟 `http://localhost:8000/`。不可直接用 `file://` 開啟 ES 模組。
GitHub：Settings → Pages → Source 選 **GitHub Actions**。此專案含部署工作流程，來源設好後可手動執行或推送 main。

Three.js 與 OrbitControls 授權見 `assets/vendor/THREE-LICENSE.txt`。
