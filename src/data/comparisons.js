// 十大高頻對決速查表、必背數字埠號速查、以及 8 週學習計畫資料

export const COMPARISONS = [
  {
    id: 'c01',
    title: 'SDN vs NFV',
    tag: '模組一｜P.7',
    leftTitle: 'SDN（軟體定義網路）',
    rightTitle: 'NFV（網路功能虛擬化）',
    rows: [
      ['核心改造', '控制層（大腦）與資料層（四肢）分離', '將專用硬體功能變成軟體（VM/容器）'],
      ['改變對象', '網路的管理與封包路由方式', '網路設備的存在形式（改跑通用伺服器）'],
      ['必考關鍵字', '中央控制器、OpenFlow 協定', '防火牆/路由器軟體化、降硬體成本'],
      ['白話譬喻', '城市中央交通行控中心遙控紅綠燈', '智慧手機用 App 取代相機/計算機']
    ]
  },
  {
    id: 'c02',
    title: 'TCP 三向交握 vs 四次揮手',
    tag: '模組三｜P.48–49 🔴弱項',
    leftTitle: '三向交握（建立連線）',
    rightTitle: '四次揮手（中斷連線）',
    rows: [
      ['流程旗標', 'SYN → SYN+ACK → ACK', 'FIN → ACK → FIN → ACK'],
      ['次數原因', '確認雙向收發暢通、防舊請求誤開', '全雙工需獨立關閉，中間有半關閉期'],
      ['關鍵狀態', 'Established（連線成立）', 'Half-Close（半關閉）、TIME_WAIT'],
      ['考試陷阱', '第 2 步伺服器將 SYN 與 ACK 合併', '第 2 步 ACK 與第 3 步 FIN 不可合併']
    ]
  },
  {
    id: 'c03',
    title: 'CSMA/CD vs CSMA/CA',
    tag: '模組三｜P.68 🔴弱項',
    leftTitle: 'CSMA/CD（碰撞偵測）',
    rightTitle: 'CSMA/CA（碰撞避免）',
    rows: [
      ['適用標準', '有線乙太網路（IEEE 802.3）', '無線 Wi-Fi（IEEE 802.11）'],
      ['核心作法', '邊傳邊聽，撞到即停＋隨機退避重傳', '先用 RTS/CTS 事前預約通道再傳'],
      ['關鍵限制', '無線衰減太快無法邊傳邊聽故禁用', '解決無線「隱藏節點」看不見對方問題'],
      ['傳輸效率', '手續較少，整體效率較高', '每次傳前需預約，整體效率略低']
    ]
  },
  {
    id: 'c04',
    title: 'VM 虛擬機器 vs Docker 容器',
    tag: '模組六｜P.32 🔴弱項',
    leftTitle: '虛擬機器（VM）',
    rightTitle: '容器技術（Docker）',
    rows: [
      ['作業系統', '每台皆須安裝完整 Guest OS', '共享宿主機 OS 核心（無 Guest OS）'],
      ['體積與啟動', '數 GB 體積、分鐘級啟動', '數 MB 體積、秒級極速啟動'],
      ['核心元件', 'Hypervisor 虛擬化管理程式', 'Image(靜態) / Container(動態) / Registry'],
      ['調度工具', '傳統虛擬化叢集管理', 'Kubernetes（K8s，貨櫃港吊車）']
    ]
  },
  {
    id: 'c05',
    title: 'CISC vs RISC 指令集',
    tag: '模組六｜P.55 🔴弱項',
    leftTitle: 'CISC（複雜指令集）',
    rightTitle: 'RISC（精簡指令集）',
    rows: [
      ['指令特色', '指令多且複雜，長度不固定', '指令少且精簡，長度固定'],
      ['管線化效率', '步長不一易停頓，CPI 遠大於 1', '極利管線化平滑執行，目標 CPI ≈ 1'],
      ['記憶體存取', '單條指令可多次存取記憶體', 'Load/Store 架構、暫存器數量多'],
      ['代表與場景', 'Intel x86 / AMD（PC、伺服器）', 'ARM / Apple M / RISC-V（行動省電）']
    ]
  },
  {
    id: 'c06',
    title: 'Overloading vs Overriding',
    tag: '模組六｜P.35 🔴弱項',
    leftTitle: 'Overloading（多載）',
    rightTitle: 'Overriding（覆寫）',
    rows: [
      ['發生位置', '「同一個類別」內部', '「父子類別」繼承關係間'],
      ['方法名稱', '相同', '相同'],
      ['參數列差異', '參數個數或資料型態「必須不同」', '參數個數與型態「完全一樣」'],
      ['主要目的', '同一功能支援多種輸入參數', '子類別改寫並客製化父類別行為']
    ]
  },
  {
    id: 'c07',
    title: 'MQTT vs CoAP（IoT 雙雄）',
    tag: '模組五｜P.66–67',
    leftTitle: 'MQTT',
    rightTitle: 'CoAP',
    rows: [
      ['傳輸層協定', 'TCP（需交握，保證送達）', 'UDP（免交握，極度省電）'],
      ['通訊架構', '發布／訂閱（須經 Broker 中間人）', '請求／回應（一對一直連，無 Broker）'],
      ['適用場景', '一對多大規模廣播推播（標頭 2B）', '極微弱裝置一對一查詢（瘦身 HTTP）'],
      ['必背特色', 'QoS 0(最多) / 1(至少) / 2(精確)', '直接相容 GET / POST 指令']
    ]
  },
  {
    id: 'c08',
    title: 'LEO 低軌衛星 vs GEO 同步衛星',
    tag: '模組一｜P.42',
    leftTitle: 'LEO（低軌衛星）',
    rightTitle: 'GEO（同步軌道衛星）',
    rows: [
      ['軌道高度', '200 ~ 2,000 公里', '約 35,786 公里（與地球同步）'],
      ['傳輸延遲', '極低（約 10 ~ 30 ms）', '極高（約 250 ms 以上）'],
      ['覆蓋需求', '單顆範圍小，需龐大衛星星座', '僅需 3 顆即可覆蓋全球（除極地）'],
      ['特殊考點', '都卜勒效應、頻繁換手、ISL 雷射鏈路', '定點追蹤、技術成熟、適合廣播']
    ]
  },
  {
    id: 'c09',
    title: 'SASE vs SSE（雲端資安）',
    tag: '模組四｜P.46',
    leftTitle: 'SASE（安全存取服務邊緣）',
    rightTitle: 'SSE（安全服務邊緣）',
    rows: [
      ['包含範圍', '完整方案：網路層 ＋ 安全層', 'SASE 的子集：僅專注於安全層'],
      ['有無 SD-WAN', '✅ 包含 SD-WAN（智慧路由優化）', '❌ 不含 SD-WAN'],
      ['共同四大支柱', 'ZTNA、CASB、SWG、FWaaS', 'ZTNA、CASB、SWG、FWaaS'],
      ['核心價值', '身分即邊緣，網路與資安一站整合', '純粹將資安防護推至雲端邊緣']
    ]
  },
  {
    id: 'c10',
    title: 'LLM vs SLM（語言模型）',
    tag: '模組二｜P.16, P.69',
    leftTitle: 'LLM（大型語言模型）',
    rightTitle: 'SLM（小型語言模型）',
    rows: [
      ['參數量級', '數百億至數兆參數（湧現能力）', '數十億以內（專精特定任務）'],
      ['運行位置', '雲端龐大 GPU 叢集（需聯網）', '手機／筆電／機房邊緣（可離線）'],
      ['隱私與成本', '機密上雲有外洩風險、算力昂貴', '資料不離本機極安全、低耗電便宜'],
      ['代表模型', 'GPT-4 / Gemini Advanced', 'Gemma / Phi-3 / Llama-3 (8B)']
    ]
  },
  {
    id: 'c11',
    title: '網路分段 vs 網路切片',
    tag: '模組一｜P.6',
    leftTitle: '網路分段（Segmentation）',
    rightTitle: '網路切片（Network Slicing）',
    rows: [
      ['應用領域', '傳統區域網路（LAN）與資安隔離', '5G 行動網路核心架構'],
      ['技術手段', '切割成獨立子網段（如 VLAN）', '同一實體網路虛擬出多張客製邏輯網'],
      ['主要目的', '防廣播風暴、阻止病毒跨部門擴散', '同時滿足 eMBB / uRLLC / mMTC 差異需求'],
      ['白話譬喻', '大辦公室用水泥牆隔成獨立包廂', '高速公路劃救護車/貨車/機車專用道']
    ]
  },
  {
    id: 'c12',
    title: 'MapReduce vs Apache Spark',
    tag: '模組五｜P.44',
    leftTitle: 'MapReduce（傳統大數據）',
    rightTitle: 'Apache Spark（新世代）',
    rows: [
      ['資料暫存處', '讀寫於「硬碟（Disk）」', '運算於「記憶體（In-Memory）」'],
      ['運算速度', '較慢但穩定', '比 MapReduce 快上百倍'],
      ['運作三階段', 'Map（拆解）→ Shuffle（洗牌）→ Reduce（彙整）', '相容 Hadoop 生態，主打高速迭代運算'],
      ['好搭檔', '搭配 HDFS 儲存分散式檔案', '適合即時串流與機器學習迭代']
    ]
  },
  {
    id: 'c13',
    title: 'Continuous Delivery vs Deployment',
    tag: '模組六｜P.33 🔴弱項',
    leftTitle: 'Continuous Delivery（持續交付）',
    rightTitle: 'Continuous Deployment（持續部署）',
    rows: [
      ['自動測試打包', '✅ 全自動完成並準備好可發布版', '✅ 全自動完成'],
      ['最後上線步驟', '需「手動」點擊確認後才上線', '通過測試即「全自動」推送正式環境'],
      ['風險控管', '適合需合規審核或人工把關的系統', '更新速度極快，極高度仰賴測試覆蓋率'],
      ['常見工具', 'Jenkins / GitHub Actions Pipeline', 'Jenkins / GitHub Actions Pipeline']
    ]
  }
];

export const MUST_KNOW_NUMBERS = [
  { label: 'DHCP 通訊埠', value: 'UDP 67 (Server) / 68 (Client)', note: 'P.1｜D 與 R 為廣播，50% 租期改單播' },
  { label: 'APIPA 失敗預設 IP', value: '169.254.X.X', note: 'P.1｜找不到 DHCP 時自動配發，僅限區網' },
  { label: 'NFC 運作頻率與距離', value: '13.56 MHz / 10cm 內', note: 'P.56｜短距離是防竊聽資安優點' },
  { label: 'UWB 定位誤差', value: '< 10 公分（ToF 測距）', note: 'P.9｜奈秒脈衝電波，防中繼攻擊' },
  { label: 'Wi-Fi 6 / Wi-Fi 7 代號', value: '802.11ax / 802.11be', note: 'P.37, 40｜1024-QAM → 4096-QAM (+20%)' },
  { label: '5G NTN 納入標準版本', value: '3GPP Release 17', note: 'P.41｜整合衛星與 HAPS 平流層平台' },
  { label: 'LEO vs GEO 高度與延遲', value: '200–2000km (10–30ms) vs 35,786km (>250ms)', note: 'P.42｜GEO 僅需 3 顆覆蓋全球' },
  { label: '5G uRLLC / eMBB 極限', value: '延遲 < 1ms / 速率達 20Gbps', note: 'P.60｜mMTC 每平方公里百萬連線' },
  { label: 'MQTT 最小標頭大小', value: '僅 2 bytes（TCP 底層）', note: 'P.66｜QoS 0 最多、1 至少、2 精確' },
  { label: 'HDFS 預設區塊與備份', value: '128 MB / 複製 3 份', note: 'P.45｜WORM 模式，忌大量小檔案' },
  { label: '綠色運算 PUE 理想值', value: '越接近 1 越節能', note: 'P.34｜PUE = 總耗電 ÷ IT 設備耗電' },
  { label: 'AI PC 算力指標單位', value: 'TOPS（每秒兆次運算）', note: 'P.25｜NPU 專攻低功耗本機矩陣運算' }
];

export const WEEKLY_PLAN = [
  {
    week: 'W1',
    phase: '階段一：打底補弱',
    focus: '🔴 模組三：網路底層全（10 題）＋ 模組六前段（5 題）',
    goal: '攻破 OSI、TCP 交握揮手、DHCP、CSMA、死結、管線化、資料庫三層，建立首批弱項閃卡。',
    milestone: '完成 15 題弱項首輪精讀並刷完對應選擇題',
    modules: ['m3', 'm6']
  },
  {
    week: 'W2',
    phase: '階段一：打底補弱',
    focus: '🔴 模組六後段（8 題）＋ 模組一前段（8 題）',
    goal: '掌握 Docker/VM、微服務、CI/CD、DevSecOps 與 5G 核心（切片、SDN/NFV、SBA、O-RAN、PON）。',
    milestone: '【測驗 1】弱項期中驗收考（模組三＋六，目標 ≥ 75 分）',
    modules: ['m6', 'm1']
  },
  {
    week: 'W3',
    phase: '階段一：打底補弱',
    focus: '模組一後段（7 題）＋ 模組四：資安驗證全（8 題）',
    goal: '完讀 NTN/LEO/Wi-Fi 6&7/UWB/NFC 與零信任、SASE、MFA、SSO、FIDO、DID、EDR、SBOM。',
    milestone: '完成網路＋電信＋資安三模組跨章連貫整理',
    modules: ['m1', 'm4']
  },
  {
    week: 'W4',
    phase: '階段一：打底補弱',
    focus: '模組二：AI 全（12 題）＋ 模組五：雲端/IoT/大數據全（10 題）',
    goal: '完讀 Transformer/LLM/SLM/RAG/CNN/XAI 與 IaaS/Serverless/MEC/MQTT/CoAP/Hadoop/ESG。',
    milestone: '全書 68 考點首輪完讀 ＋【測驗 2】全範圍一模（目標 ≥ 70 分）',
    modules: ['m2', 'm5']
  },
  {
    week: 'W5',
    phase: '階段二：刷題整合',
    focus: '🔴 弱項二輪爆破 ＋ 十大高頻比較對決',
    goal: '重刷模組三＋六錯題本，徹底消除 SDN/NFV、MQTT/CoAP、VM/Docker、Overloading/Overriding 等混淆。',
    milestone: '弱項模組測驗正確率突破 80%',
    modules: ['m3', 'm6']
  },
  {
    week: 'W6',
    phase: '階段二：刷題整合',
    focus: '非選簡答與實務情境題手寫特訓',
    goal: '配合 AI 教練 6/ 非選架構規劃器，限時手寫 15 題高頻 5G/AI/資安/網路簡答擬答。',
    milestone: '【測驗 3】全真二模（含手寫配速，目標 ≥ 80 分）',
    modules: ['m1', 'm2', 'm4']
  },
  {
    week: 'W7',
    phase: '階段三：模考衝刺',
    focus: '錯題清零 ＋ 全 68 閃卡轉綠燈大作戰',
    goal: '僅針對紅黃燈卡片與錯題本火力複習，配合 5/ 考官口述演練消除「假懂」盲點。',
    milestone: '【測驗 4】定錨三模（比照正式筆試時段，目標 ≥ 85 分）',
    modules: ['m3', 'm6', 'm1', 'm2', 'm4', 'm5']
  },
  {
    week: 'W8',
    phase: '階段三：終極衝刺',
    focus: '考前七天高投報總衝刺（不碰新難題）',
    goal: '速刷必背數字表、十大對決表、紅燈錯題本，D-1 啟動 7/ 考前一夜衝刺計畫並 22:30 就寢。',
    milestone: '身心穩定、關鍵字熟練度巔峰上考場！',
    modules: ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']
  }
];
