// 中華電信擬真選擇題庫（45 題，涵蓋全 6 模組，特別加強弱項模組三與模組六高頻陷阱）
export const QUIZZES = [
  // ========== 模組三：網路底層與核心協定（12 題，弱項重點強化） ==========
  {
    id: 'q01',
    module: 'm3',
    page: 'P.1',
    question: '在 DHCP 取得 IP 位址的 DORA 流程中，哪兩個步驟必然是以「廣播（Broadcast）」方式發送？',
    options: [
      'Discover 與 Offer',
      'Discover 與 Request',
      'Offer 與 Acknowledge',
      'Request 與 Acknowledge'
    ],
    answer: 1,
    explanation: '第一步 Discover 因用戶端尚未知道 DHCP 伺服器位置而廣播；第三步 Request 也必須廣播，藉此通知「所有」伺服器自己選了哪一台的 IP，讓沒被選上的伺服器收回預留位址。'
  },
  {
    id: 'q02',
    module: 'm3',
    page: 'P.1',
    question: '當電腦連線網路卻找不到 DHCP 伺服器（DORA 失敗）時，作業系統會自動配發下列哪一組 APIPA 私有 IP，且 DHCP 伺服器端預設使用哪個 Port？',
    options: [
      '192.168.X.X；TCP Port 67',
      '169.254.X.X；UDP Port 67',
      '169.254.X.X；UDP Port 68',
      '127.0.0.1；TCP Port 68'
    ],
    answer: 1,
    explanation: 'APIPA 機制的自動配發網段為 169.254.X.X（僅限區網互通）；DHCP 底層使用 UDP 協定，伺服器端（Server）為 Port 67，用戶端（Client）為 Port 68。'
  },
  {
    id: 'q03',
    module: 'm3',
    page: 'P.62–63',
    question: '在 OSI 七層模型中，資料在「資料連結層（L2）」與「網路層（L3）」封裝後的資料單位（PDU）分別稱為什麼？',
    options: [
      '位元（Bit）、訊框（Frame）',
      '訊框（Frame）、封包（Packet）',
      '封包（Packet）、區段（Segment）',
      '區段（Segment）、位元（Bit）'
    ],
    answer: 1,
    explanation: '由下往上必背順序：L1 實體層＝位元（Bit）、L2 資料連結層＝訊框（Frame）、L3 網路層＝封包（Packet）、L4 傳輸層＝區段（Segment）。'
  },
  {
    id: 'q04',
    module: 'm3',
    page: 'P.62',
    question: '下列關於 OSI 七層架構與對應功能或設備的配對，何者「錯誤」？',
    options: [
      '表達層（L6）：資料加密、壓縮與格式轉換',
      '網路層（L3）：IP 定址與路由器（Router）',
      '資料連結層（L2）：MAC 位址與集線器（Hub）',
      '傳輸層（L4）：TCP/UDP 確保可靠或快速傳輸'
    ],
    answer: 2,
    explanation: '集線器（Hub）僅負責訊號廣播轉送，屬於 L1 實體層；L2 資料連結層對應的代表設備是交換器（Switch）。'
  },
  {
    id: 'q05',
    module: 'm3',
    page: 'P.64',
    question: '我們常用的網路測試工具 Ping 所採用的 ICMP 協定，在 TCP/IP 四層模型中位於哪一層？',
    options: [
      '應用層（Application）',
      '傳輸層（Transport）',
      '網際層（Internet）',
      '網路存取層（Network Access）'
    ],
    answer: 2,
    explanation: 'ICMP 與 IP 同屬於 TCP/IP 的網際層（對應 OSI L3 網路層）；TCP/UDP 才位於傳輸層。'
  },
  {
    id: 'q06',
    module: 'm3',
    page: 'P.48',
    question: '在 TCP 三向交握（Three-way Handshake）建立連線的過程中，伺服器端在第二步驟回覆給客戶端的旗標（Flags）為何？',
    options: [
      'SYN',
      'SYN + ACK',
      'FIN + ACK',
      'ACK'
    ],
    answer: 1,
    explanation: '三向交握順序：1. Client 送 SYN → 2. Server 回 SYN + ACK → 3. Client 回 ACK 建立連線（Established）。'
  },
  {
    id: 'q07',
    module: 'm3',
    page: 'P.49',
    question: '關於 TCP 終止連線採用「四次揮手」而非三次的原因及 TIME_WAIT 狀態，下列敘述何者正確？',
    options: [
      '因為 TCP 是半雙工傳輸，必須分開關閉',
      '因 TCP 為全雙工，一方發 FIN 後另一方可能仍有資料未傳完，會先回 ACK 進入半關閉狀態',
      'TIME_WAIT 狀態發生在伺服器端收到第一個 FIN 時',
      '為了加密斷線過程防止駭客竊聽'
    ],
    answer: 1,
    explanation: 'TCP 為全雙工，收到對方 FIN 後可能還有剩餘資料要送，因此先回 ACK（進入半關閉），等自身資料傳完才發 FIN。TIME_WAIT 發生在主動關閉方（客戶端）發完最後一個 ACK 後。'
  },
  {
    id: 'q08',
    module: 'm3',
    page: 'P.68',
    question: '為什麼無線網路（IEEE 802.11）採用 CSMA/CA 而非有線乙太網路的 CSMA/CD？',
    options: [
      'CSMA/CA 傳輸效率遠高於 CSMA/CD',
      '無線電波在空氣中衰減快，裝置無法邊傳送邊精準偵測遠方碰撞，且存在隱藏節點問題',
      'CSMA/CD 僅支援光纖而不支援銅線',
      'CSMA/CA 不需要任何事前預約手續'
    ],
    answer: 1,
    explanation: '無線環境存在訊號衰減與隱藏節點問題，無法邊發送邊偵測碰撞，故改用 CSMA/CA 搭配 RTS/CTS 事前預約來避免碰撞（代價是整體手續較繁雜、效率略低）。'
  },
  {
    id: 'q09',
    module: 'm3',
    page: 'P.36',
    question: '當一個「純 IPv6」的客戶端想要存取外部「純 IPv4」的舊型伺服器時，最適合使用哪一種互通技術？',
    options: [
      '雙疊合（Dual Stack）',
      '隧道技術（Tunneling）',
      '轉譯技術（NAT64 / DNS64）',
      'APIPA 自動定址'
    ],
    answer: 2,
    explanation: '純 IPv6 與純 IPv4 無法直接溝通，必須透過 NAT64 / DNS64 進行封包格式轉譯；雙疊合需設備同時跑兩套協定，隧道則是將 IPv6 封裝在 IPv4 中穿越。'
  },
  {
    id: 'q10',
    module: 'm3',
    page: 'P.39',
    question: '在 QoS（服務品質）的四大衡量指標中，哪一項指的是「延遲時間的不穩定波動」，且對即時影音通話傷害最大？',
    options: [
      '頻寬（Bandwidth）',
      '延遲（Latency）',
      '抖動（Jitter）',
      '丟包率（Packet Loss）'
    ],
    answer: 2,
    explanation: '抖動（Jitter）是封包到達時間間隔的不穩定變化，會造成語音斷續或視訊嚴重卡頓。'
  },
  {
    id: 'q11',
    module: 'm3',
    page: 'P.53',
    question: '在 FCAPS 網路管理模型中，若中華電信需要「統計用戶消耗的網路流量作為收費依據」，以及「監控尖峰時段頻寬是否變慢」，分別對應哪兩項？',
    options: [
      'Configuration、Fault',
      'Accounting、Performance',
      'Accounting、Fault',
      'Security、Performance'
    ],
    answer: 1,
    explanation: 'Accounting 負責資源統計與計費；Performance 負責監控網路還沒壞但跑不快的效能指標；Fault 則是故障偵測與修復。'
  },
  {
    id: 'q12',
    module: 'm3',
    page: 'P.5',
    question: '關於內容傳遞網路（CDN）的敘述，下列何者「錯誤」？',
    options: [
      '透過各地的邊緣伺服器（Edge Server）就近提供快取資料以降低延遲',
      '能減輕後方源伺服器（Origin Server）的流量負擔',
      '具備分散式架構，可協助吸收並緩解 DDoS 攻擊流量',
      '現代 CDN 嚴格受限於只能傳輸靜態圖片，完全無法協助優化動態內容'
    ],
    answer: 3,
    explanation: '早期 CDN 以靜態內容為主，但現代 CDN 也能透過動態路由優化等技術加速動態內容傳輸！'
  },

  // ========== 模組六：軟工、資料庫與計概基礎（11 題，弱項重點強化） ==========
  {
    id: 'q13',
    module: 'm6',
    page: 'P.10',
    question: '作業系統中的「銀行家演算法（Banker\'s Algorithm）」與「鴕鳥演算法（Ostrich Algorithm）」，分別對應哪兩種死結處理策略？',
    options: [
      '預防（Prevention）、偵測（Detection）',
      '避免（Avoidance）、忽略（Ignorance）',
      '預防（Prevention）、忽略（Ignorance）',
      '避免（Avoidance）、恢復（Recovery）'
    ],
    answer: 1,
    explanation: '銀行家演算法在分配資源前先沙盤推演是否安全，屬於「死結避免（Avoidance）」；鴕鳥演算法則是乾脆假裝不管（Windows/Linux 實務常用），屬於「死結忽略（Ignorance）」。'
  },
  {
    id: 'q14',
    module: 'm6',
    page: 'P.54',
    question: '為了解決 CPU 管線化（Pipelining）中的「資料障礙（Data Hazard）」與「控制障礙（Control Hazard）」，最經典的解法依序為何？',
    options: [
      '增加硬體資源、分離快取',
      '資料前向傳遞（Data Forwarding）、分支預測（Branch Prediction）',
      '分支預測（Branch Prediction）、資料前向傳遞（Data Forwarding）',
      '增加記憶體容量、減少暫存器'
    ],
    answer: 1,
    explanation: '三大障礙解法速記：結構障礙→增硬體/分離快取；資料障礙→Data Forwarding/指令重排；控制障礙→分支預測/延遲分支。'
  },
  {
    id: 'q15',
    module: 'm6',
    page: 'P.55',
    question: '下列關於 RISC（精簡指令集）架構特性的描述，何者「正確」？',
    options: [
      '指令長度不固定，電路解碼複雜',
      '代表處理器為 Intel x86 與 AMD',
      '採 Load/Store 架構、指令長度固定，極利於管線化且目標 CPI 近似於 1',
      '暫存器數量極少，鼓勵直接由記憶體執行複雜運算'
    ],
    answer: 2,
    explanation: 'RISC（代表如 ARM、Apple M 系列、RISC-V）具備固定指令長度、Load/Store 架構、較多暫存器與高管線化效率；A、B 皆為 CISC 特性。'
  },
  {
    id: 'q16',
    module: 'm6',
    page: 'P.47',
    question: '在資料庫三層架構（ANSI/SPARC）中，當 DBA 為了效能將硬碟改為 SSD 並新增底層索引（修改內部層），但完全不需要修改整體資料邏輯結構（概念層）時，這展現了哪一種特性？',
    options: [
      '邏輯資料獨立性（Logical Data Independence）',
      '實體資料獨立性（Physical Data Independence）',
      '外部視圖獨立性（View Independence）',
      '交易隔離性（Isolation）'
    ],
    answer: 1,
    explanation: '概念層 ↔ 內部層之間互不影響稱為「實體資料獨立性」；外部層 ↔ 概念層之間互不影響才是「邏輯資料獨立性」。'
  },
  {
    id: 'q17',
    module: 'm6',
    page: 'P.14',
    question: '若企業要儲存結構靈活的 JSON 文件，以及高速快取鍵值資料，分別最適合選用哪兩款 NoSQL 資料庫？',
    options: [
      'Neo4j、Cassandra',
      'MongoDB、Redis',
      'Redis、Neo4j',
      'Cassandra、MongoDB'
    ],
    answer: 1,
    explanation: 'NoSQL 四大代表：文件型（JSON）＝MongoDB、鍵值型（快取）＝Redis、圖形型（社群關係）＝Neo4j、欄族型＝Cassandra。'
  },
  {
    id: 'q18',
    module: 'm6',
    page: 'P.35',
    question: '在物件導向程式設計（OOP）的多型概念中，關於 Overloading（多載）與 Overriding（覆寫）的差異，何者正確？',
    options: [
      'Overriding 發生在同一類別內，參數型態不同',
      'Overloading 發生在父子類別間，名稱與參數完全一致',
      'Overriding 發生在父子類別間，方法名稱與參數完全一樣但改寫實作；Overloading 發生在同一類別內，名稱相同但參數個數或型態不同',
      '兩者完全相同，只是不同語言的稱呼'
    ],
    answer: 2,
    explanation: '覆寫（Overriding）＝父子類別間同簽章改寫功能；多載（Overloading）＝同類別內同方法名、不同參數列。'
  },
  {
    id: 'q19',
    module: 'm6',
    page: 'P.32',
    question: '相較於傳統虛擬機器（VM），Docker 容器技術能做到體積僅數 MB 且秒級啟動的核心原因為何？',
    options: [
      '容器不需要作業系統即可獨立在裸機執行',
      '容器共享宿主機的作業系統核心，不需為每個單位啟動完整的 Guest OS',
      '容器將所有程式都轉譯成 CISC 機器碼',
      '容器不具任何檔案或程序隔離性'
    ],
    answer: 1,
    explanation: 'VM 每台都要安裝完整 Guest OS，體積大、啟動慢；Docker 容器共享主機 OS 核心，同時保有程序與檔案隔離性。'
  },
  {
    id: 'q20',
    module: 'm6',
    page: 'P.31',
    question: '在微服務（Microservices）生態系中，用來防止某單一服務故障引發全站連鎖雪崩爆炸的「保險絲」元件稱為什麼？',
    options: [
      'API Gateway（API 閘道）',
      'Service Discovery（服務發現）',
      'Circuit Breaker（斷路器）',
      'Load Balancer（負載平衡器）'
    ],
    answer: 2,
    explanation: 'Circuit Breaker（斷路器）像電路保險絲，在下游服務故障時快速切斷異常請求防止連鎖雪崩；API Gateway 是統一入口門神。'
  },
  {
    id: 'q21',
    module: 'm6',
    page: 'P.33',
    question: '在 CI/CD 流程中，Continuous Delivery（持續交付）與 Continuous Deployment（持續部署）最關鍵的差別在於？',
    options: [
      '前者不做自動化測試，後者才做',
      '前者最後上線正式環境需「手動」點擊確認發布，後者則是通過測試後「全自動」發布上線',
      '前者僅適用前端網頁，後者僅適用後端資料庫',
      '前者使用 Jenkins，後者只能使用 Docker'
    ],
    answer: 1,
    explanation: 'Delivery（交付）打包至可發布狀態並保留最後人工確認鈕；Deployment（部署）則連最後一哩路都全自動推送上線。'
  },
  {
    id: 'q22',
    module: 'm6',
    page: 'P.13',
    question: 'DevSecOps 強調的「安全左移（Shift-Left）」是指下列哪一種作法？',
    options: [
      '將所有資安責任全部移交給外部資安顧問公司',
      '在軟體開發生命週期的最前期（寫程式階段）就導入自動化資安檢測，而非等到上線前才驗收',
      '將所有資料庫伺服器實體遷移至左側機櫃',
      '犧牲所有開發速度以換取 100% 手動人工審查'
    ],
    answer: 1,
    explanation: '開發流程由左到右，安全左移就是把資安檢測提前至開發初期，搭配 CI/CD 自動化掃描兼顧速度與安全。'
  },
  {
    id: 'q23',
    module: 'm6',
    page: 'P.12',
    question: '企業推廣 No-Code 讓「公民開發者」自行製作部門工具時，若員工未經資訊部門核准就私下將機密上傳雲端工具，最容易引發哪一種資安問題？',
    options: [
      'DDoS 阻斷服務攻擊',
      '影子 IT（Shadow IT）',
      '廣播風暴（Broadcast Storm）',
      '冷啟動延遲（Cold Start）'
    ],
    answer: 1,
    explanation: '未經 IT 部門納管與核准而私下使用的軟體或雲端服務，會成為企業資安死角，稱為「影子 IT（Shadow IT）」。'
  },

  // ========== 模組一：5G、光纖與無線通訊（8 題） ==========
  {
    id: 'q24',
    module: 'm1',
    page: 'P.60',
    question: '遠距醫療手術與自動駕駛汽車最需要 5G 的哪一項核心特性切片？',
    options: [
      'eMBB（增強型行動寬頻）',
      'uRLLC（超可靠低延遲通訊）',
      'mMTC（大量機器型通訊）',
      'CSMA/CA（碰撞避免）'
    ],
    answer: 1,
    explanation: '遠距開刀與自駕車要求毫秒級（1ms 內）極低延遲與超高可靠度，對應 uRLLC；智慧水電錶對應 mMTC；8K/VR 對應 eMBB。'
  },
  {
    id: 'q25',
    module: 'm1',
    page: 'P.7',
    question: '關於 SDN 與 NFV 的比較，下列敘述何者正確？',
    options: [
      'SDN 的核心是將防火牆等硬體變成軟體跑在通用伺服器上',
      'OpenFlow 是 NFV 最著名的虛擬機管理協定',
      'SDN 將控制層與資料轉發層分離並集中控制，代表協定為 OpenFlow；NFV 則是將專用網路設備功能軟體化',
      '5G 網路切片僅需 NFV，完全不需要 SDN'
    ],
    answer: 2,
    explanation: 'SDN 改變控制方式（控制與轉發分離，協定 OpenFlow）；NFV 改變設備型態（軟體化取代專用硬體）；兩者共同支撐 5G 網路切片。'
  },
  {
    id: 'q26',
    module: 'm1',
    page: 'P.58',
    question: '在 5G 核心網（5GC）的 SBA 架構中，哪一個核心網元屬於「使用者面（User Plane）」，負責實際搬運資料流量至網際網路？',
    options: [
      'AMF（移動管理功能）',
      'SMF（連線管理功能）',
      'UPF（用戶平面功能）',
      'RIC（智慧控制器）'
    ],
    answer: 2,
    explanation: '5GC 採控制面與用戶面分離（CUPS）：AMF 與 SMF 屬於控制面大腦；UPF 才是實際轉發資料的用戶面手腳。RIC 屬於 O-RAN。'
  },
  {
    id: 'q27',
    module: 'm1',
    page: 'P.57',
    question: 'PON（被動光纖網路）架構之所以稱為「被動（Passive）」，主要是因為下列哪項原因？',
    options: [
      '用戶端 ONU 只有在電信機房喚醒時才被動傳輸',
      '中繼的光分歧器（Splitter）利用光學物理分光，完全不需要外部電源',
      '光纖傳輸速度比銅線被動且較慢',
      '機房端的 OLT 不需要插電即可運作'
    ],
    answer: 1,
    explanation: 'PON 最大的省維護成本核心就是路邊交接箱的 Splitter（光分歧器）不需供電！OLT 與用戶端 ONU/ONT 仍需電源。'
  },
  {
    id: 'q28',
    module: 'm1',
    page: 'P.41–42',
    question: '關於低軌衛星（LEO）與非地面網路（NTN）的敘述，下列何者「錯誤」？',
    options: [
      'LEO 運行高度約 200 至 2,000 公里，延遲遠低於 35,786 公里的 GEO 同步衛星',
      '因 LEO 移動速度極快，通訊系統需處理都卜勒效應與頻繁換手（Handover）',
      '3GPP Release 17 首次將 NTN 正式納入 5G 標準',
      'LEO 單一顆衛星即可覆蓋大半個地球，只需 3 顆就能完成全球覆蓋'
    ],
    answer: 3,
    explanation: '只需 3 顆即可覆蓋全球（除極地）的是高軌的 GEO 同步衛星；LEO 高度低覆蓋面積小，必須發射龐大的「衛星星座」接力覆蓋。'
  },
  {
    id: 'q29',
    module: 'm1',
    page: 'P.40',
    question: 'Wi-Fi 7（IEEE 802.11be）引入哪一項關鍵技術，允許手機「同時」使用 2.4GHz、5GHz、6GHz 多個頻段傳輸以聚合頻寬並降低延遲？',
    options: [
      'TWT（目標喚醒時間）',
      'MLO（多重連接模式）',
      'ToF（飛行時間）',
      'ZTP（零接觸部署）'
    ],
    answer: 1,
    explanation: 'MLO（Multi-Link Operation）是 Wi-Fi 7 (802.11be) 最具代表性的多頻段併行技術，並搭配 4096-QAM 提升速率。'
  },
  {
    id: 'q30',
    module: 'm1',
    page: 'P.37',
    question: 'Wi-Fi 6（802.11ax）透過將無線頻道細分為多個資源單位（RU），讓路由器能「同時」服務多個小封包用戶、解決高密度車站塞車的技術為何？',
    options: [
      'OFDMA',
      'CSMA/CD',
      'Massive MIMO',
      'NFC 點對點'
    ],
    answer: 0,
    explanation: 'OFDMA 將頻寬切分為多個 RU（Resource Unit）達成「物流併車」效果，大幅改善高密度環境延遲。'
  },
  {
    id: 'q31',
    module: 'm1',
    page: 'P.9',
    question: 'Apple AirTag 與數位車鑰匙能達到誤差小於 10 公分的精準方向定位，並防範汽車鑰匙中繼攻擊，係採用哪項技術與測距原理？',
    options: [
      'NFC；13.56 MHz 卡片模擬',
      'UWB 超寬頻；飛行時間（ToF）',
      '藍牙；廣播訊號強度',
      'Wi-Fi 6；TWT 排程'
    ],
    answer: 1,
    explanation: 'UWB 發送奈秒級極短脈衝並以飛行時間（Time of Flight, ToF）精準計算實體距離，達公分級精度並有效抵禦中繼攻擊。'
  },

  // ========== 模組四：資訊安全與身分驗證（5 題） ==========
  {
    id: 'q32',
    module: 'm4',
    page: 'P.3',
    question: '在零信任架構（Zero Trust）中，為了落實「假設已遭入侵（Assume Breach）」原則並防止駭客在企業內網橫向移動，最常搭配下列哪一項技術？',
    options: [
      '微切分（Micro-segmentation）',
      '擴大單一內網 VPN 邊界',
      '關閉所有 MFA 驗證',
      '將所有員工設為最高管理員權限'
    ],
    answer: 0,
    explanation: '微切分將網路切成極小的獨立防護區塊，即使單一節點遭駭，攻擊者也被困在該區塊無法橫向移動。'
  },
  {
    id: 'q33',
    module: 'm4',
    page: 'P.46',
    question: '關於 SASE 與 SSE 兩種雲端安全架構的關係，下列敘述何者正確？',
    options: [
      'SSE 包含 SD-WAN，而 SASE 不包含',
      'SASE ＝ SD-WAN（網路層）＋ SSE（包含 ZTNA、CASB、SWG、FWaaS 四大安全支柱）',
      'SASE 僅用於地端實體機房，不支援雲端',
      '兩者皆與零信任（ZTNA）無關'
    ],
    answer: 1,
    explanation: 'SSE 是 SASE 的安全子集（ZTNA/CASB/SWG/FWaaS）；完整的 SASE 還整合了網路優化層 SD-WAN。'
  },
  {
    id: 'q34',
    module: 'm4',
    page: 'P.28',
    question: '關於 FIDO（及 Passkey 通行密鑰）無密碼驗證機制的安全性與隱私保護，何者「正確」？',
    options: [
      '使用者的指紋特徵會加密上傳至雲端伺服器比對',
      '採用對稱加密，伺服器與手機共用同一把金鑰',
      '採非對稱加密，私鑰與生物特徵永遠留在使用者本機設備，伺服器僅存公鑰驗證簽章',
      '必須搭配簡訊 OTP 才能防範網路釣魚'
    ],
    answer: 2,
    explanation: 'FIDO 最大考點：私鑰鎖在本機安全晶片、生物特徵永不離開設備，伺服器僅以公鑰驗證簽章，徹底防範釣魚與生物個資外洩。'
  },
  {
    id: 'q35',
    module: 'm4',
    page: 'P.51',
    question: '在 DID（分散式數位身分）應用中，若你想向網站證明「我已年滿 18 歲」卻「不揭露自己的實際出生年月日」，應搭配下列哪一種密碼學技術？',
    options: [
      '零知識證明（Zero-Knowledge Proof, ZKP）',
      '重放攻擊（Replay Attack）',
      '資料前向傳遞（Data Forwarding）',
      '單點登入（SSO）'
    ],
    answer: 0,
    explanation: '零知識證明（ZKP）可達成選擇性揭露：向驗證者證明某條件成立，而不必洩漏原始敏感資料本身。'
  },
  {
    id: 'q36',
    module: 'm4',
    page: 'P.29–30',
    question: '當開源軟體爆發類似 Log4j 的重大供應鏈漏洞時，企業可透過哪一項「軟體成分清單」快速清查受影響系統？且若將端點偵測監控委外給資安廠商代管，稱為什麼服務？',
    options: [
      'SASE；XDR',
      'SBOM；MDR',
      'OIDC；EDR',
      'VEX；AV'
    ],
    answer: 1,
    explanation: 'SBOM（軟體物料清單，如 SPDX/CycloneDX）像食品成分表可速查漏洞套件；MDR（Managed Detection and Response）則是託管委外資安監控服務。'
  },

  // ========== 模組二：人工智慧與生成式 AI（5 題） ==========
  {
    id: 'q37',
    module: 'm2',
    page: 'P.16',
    question: '企業導入大型語言模型（LLM）做內部客服時，為了解決模型「一本正經胡說八道（幻覺）」且不懂公司最新文件的痛點，目前最主流的技術架構為何？',
    options: [
      '擴散模型（Diffusion Model）',
      '檢索增強生成（RAG）',
      '鴕鳥演算法（Ostrich Algorithm）',
      '網路切片（Network Slicing）'
    ],
    answer: 1,
    explanation: 'RAG（Retrieval-Augmented Generation）強制 AI 在回答前先檢索企業內部真實資料庫，確保答案最新且有憑有據，大幅降低幻覺。'
  },
  {
    id: 'q38',
    module: 'm2',
    page: 'P.17',
    question: '關於 Transformer 架構衍生出的兩大主流模型門派，下列配對何者正確？',
    options: [
      'GPT 系列主打編碼器（Encoder）；BERT 系列主打解碼器（Decoder）',
      'GPT 系列主打解碼器（Decoder，擅長生成對話）；BERT 系列主打編碼器（Encoder，擅長雙向理解分類）',
      '兩者皆是基於 RNN 與 LSTM 改良而成',
      '兩者皆無法在 GPU 上進行平行運算'
    ],
    answer: 1,
    explanation: '經典比較題：GPT（OpenAI）保留 Decoder 專攻文本生成；BERT（Google）保留 Encoder 專攻雙向閱讀理解與分類。'
  },
  {
    id: 'q39',
    module: 'm2',
    page: 'P.20',
    question: '在卷積神經網路（CNN）處理影像辨識的三個核心步驟中，哪一層負責「縮小圖片尺寸、濃縮保留重要特徵以加速運算」？',
    options: [
      '卷積層（Convolution Layer）',
      '池化層（Pooling Layer）',
      '全連接層（Fully Connected Layer）',
      '表達層（Presentation Layer）'
    ],
    answer: 1,
    explanation: 'CNN 三層分工：卷積層＝提取局部特徵；池化層＝降維濃縮加速；全連接層＝彙整輸出最終分類結果。'
  },
  {
    id: 'q40',
    module: 'm2',
    page: 'P.22–23',
    question: '銀行使用深度學習模型審核房貸卻只輸出「拒絕」而無法交代理由，若要打破 AI 黑盒子透明交代「因負債比過高」，應導入下列哪一項技術？',
    options: [
      '強人工智慧（AGI）',
      '可解釋人工智慧（XAI）',
      '主權人工智慧（Sovereign AI）',
      '擴散模型（Diffusion Model）'
    ],
    answer: 1,
    explanation: '醫療、司法、金融放貸等高風險領域強制需要 XAI（Explainable AI），提供透明且人類可查證的決策依據。'
  },
  {
    id: 'q41',
    module: 'm2',
    page: 'P.69',
    question: '某企業想在「完全斷網的機房內網與員工筆電本機」部署 AI 文件摘要助理，兼顧極低延遲與最高資料隱私，優先應選擇下列哪一種方案？',
    options: [
      '千億參數雲端公有 LLM',
      '小型語言模型（SLM）搭配具 NPU 的終端設備',
      '傳統單模態規則關鍵字查詢',
      'GEO 同步衛星連線雲端 GPU'
    ],
    answer: 1,
    explanation: 'SLM（如 Gemma、Phi-3、Llama-3 8B）體積精簡可直接於具備 NPU 的本地端離線執行，資料不上雲且省電低延遲。'
  },

  // ========== 模組五：雲端、物聯網與大數據（4 題） ==========
  {
    id: 'q42',
    module: 'm5',
    page: 'P.66–67',
    question: '比較物聯網兩大輕量協定 MQTT 與 CoAP，下列敘述何者「正確」？',
    options: [
      'MQTT 底層使用 UDP 且不需 Broker；CoAP 使用 TCP 且採發布訂閱',
      'MQTT 底層使用 TCP 並透過 Broker 進行一對多發布／訂閱；CoAP 底層使用 UDP 採一對一請求／回應',
      'MQTT 的 QoS 0 保證訊息精確送達一次且絕不重複',
      'CoAP 與網頁常見的 GET/POST 指令完全不相容'
    ],
    answer: 1,
    explanation: 'MQTT＝TCP＋Broker＋Pub/Sub（QoS 2 才是精確一次，QoS 0 為最多一次）；CoAP＝UDP＋無 Broker＋瘦身版 HTTP（支援 GET/POST）。'
  },
  {
    id: 'q43',
    module: 'm5',
    page: 'P.43',
    question: '關於無伺服器運算（Serverless / FaaS）的敘述，何者「錯誤」？',
    options: [
      '開發者無需維護底層伺服器與作業系統，並採依實際使用量計費',
      '採事件驅動（Event-Driven），如 AWS Lambda',
      '若函數太久未被呼叫，初次啟動可能遇到「冷啟動（Cold Start）」延遲',
      '非常適合用來執行 24 小時不間斷的超長時間高負載運算'
    ],
    answer: 3,
    explanation: 'Serverless 適合短時間、事件觸發、流量起伏大的任務；不適合長時間持續高負載運算（成本反而不划算且有執行時間上限）。'
  },
  {
    id: 'q44',
    module: 'm5',
    page: 'P.44–45',
    question: '關於 Hadoop 生態系（HDFS 與 MapReduce）及 Apache Spark 的敘述，何者正確？',
    options: [
      'HDFS 中由 NameNode 儲存實際資料區塊，DataNode 儲存目錄元數據',
      'HDFS 預設區塊為 128MB 且非常適合儲存數億個極小的文字檔',
      'Apache Spark 因將運算資料存於記憶體（In-Memory），速度比存寫於硬碟的 MapReduce 快百倍',
      'HDFS 支援頻繁隨機修改既有檔案的特定字元'
    ],
    answer: 2,
    explanation: 'NameNode 管元數據、DataNode 存實際區塊（預設 128MB，複製 3 份）；HDFS 採 WORM 且忌大量小檔案（會撐爆 NameNode 記憶體）。Spark 靠 In-Memory 完勝 MapReduce！'
  },
  {
    id: 'q45',
    module: 'm5',
    page: 'P.34',
    question: '在綠色運算（Green Computing）與資料中心 ESG 評估中，電力使用效率指標 PUE（Power Usage Effectiveness）數值為何時代表最節能？',
    options: [
      '越接近 0 越好',
      '越接近 1 越好',
      '越接近 100 越好',
      '越高代表散熱效果越佳'
    ],
    answer: 1,
    explanation: 'PUE＝機房總耗電 ÷ IT 設備耗電，理論下限為 1。越接近 1 代表電力幾乎全用於伺服器運算而非冷氣空調耗損，越節能。'
  }
];
