// 對應《中華電信8週備考系統計畫表.md》的結構化學習資料

export const STUDY_PHASES = [
  {
    id: 'phase1',
    name: '階段一：打底補弱期',
    weeks: 'W1–W4',
    hours: '約 84 小時',
    summary: '先攻模組三、六弱項底層，再完成全書 68 主題首輪精讀',
  },
  {
    id: 'phase2',
    name: '階段二：刷題整合期',
    weeks: 'W5–W6',
    hours: '約 42 小時',
    summary: '跨章觀念連線、十大高頻比較表與非選簡答手寫特訓',
  },
  {
    id: 'phase3',
    name: '階段三：模考衝刺期',
    weeks: 'W7–W8',
    hours: '約 42 小時',
    summary: '全真計時定錨模考、錯題清零與考前七天高投報搶分',
  },
];

export const DAILY_ROUTINES = {
  weekday: {
    label: '平日 120 分鐘高密度微循環（週一～五）',
    totalMinutes: 120,
    blocks: [
      { id: 'wd-0', time: '通勤／午休 15–20m', title: '閃卡間隔提取（額外紅利）', desc: '快速刷 15–20 張高頻考點閃卡，標記卡頓題' },
      { id: 'wd-1', time: '晚間區塊 A｜20m', title: '昨日提取複習（D-1 與 D-3）', desc: '不翻書！回想昨天讀的 3–4 個考點，默寫核心關鍵字' },
      { id: 'wd-2', time: '晚間區塊 B｜50m', title: '新考點精讀（3–4 頁）', desc: '讀教材 → 拆解「定義＋白話譬喻＋3 延伸考點」→ 畫簡易關係圖' },
      { id: 'wd-3', time: '休息｜10m', title: '記憶發散鞏固', desc: '離開螢幕喝水走動，不滑短影音（避免干擾記憶寫入）' },
      { id: 'wd-4', time: '晚間區塊 C｜30m', title: '即學即測／口述輸出', desc: '寫 5–10 題對應選擇題，或抽 1 題做口述考官演練' },
      { id: 'wd-5', time: '收尾｜10m', title: '錯題入庫與明日預告', desc: '把卡住的專有名詞加入錯題閃卡清單，排定明晚頁碼' },
    ],
  },
  weekend: {
    label: '假日 5.5 小時深度攻堅節奏（週六、週日）',
    totalMinutes: 330,
    blocks: [
      { id: 'we-1', time: '09:00–11:30｜2.5h', title: '早場黃金腦力', desc: '週六：攻克本週最硬弱項（4–6 頁深度精讀）｜週日：限時測驗／考古題實戰' },
      { id: 'we-2', time: '11:30–14:00｜休息', title: '午間徹底休息', desc: '吃飯＋午睡 20–30 分鐘，保持穩定續航力' },
      { id: 'we-3', time: '14:00–16:00｜2.0h', title: '下午輸出強化', desc: '週六：弱項專項刷題＋手寫 2 題簡答｜週日：深度錯題檢討與排除邏輯記錄' },
      { id: 'we-4', time: '16:00–17:00｜1.0h', title: '收尾盤點', desc: '製作本週閃卡＋複習 D-7 舊進度，更新「紅黃綠燈熟練度表」' },
    ],
  },
};

export const MOCK_EXAMS = [
  { id: 'm1', name: '測驗 1｜弱項驗收', when: 'W2 週日', scope: '模組三＋模組六（23 主題）', format: '選擇 25 題＋非選 2 題（60 分鐘）', target: '≥ 75 分' },
  { id: 'm2', name: '測驗 2｜全範圍一模', when: 'W4 週日', scope: '全 68 主題首輪總檢', format: '選擇 40 題＋非選 3 題（90 分鐘）', target: '≥ 70 分' },
  { id: 'm3', name: '測驗 3｜全真二模', when: 'W6 週日', scope: '跨章情境＋高難度陷阱', format: '選擇 40 題＋非選 4 題（90 分鐘）', target: '≥ 80 分' },
  { id: 'm4', name: '測驗 4｜定錨三模', when: 'W7 週日', scope: '比照正式筆試時段全真演練', format: '選擇 40 題＋非選 4 題（90 分鐘）', target: '≥ 85 分' },
];

export const ESSAY_QUESTIONS = [
  {
    id: 'e01',
    module: 'm3',
    page: 'P.48–49',
    title: 'TCP 三向交握與四次揮手（全雙工與 TIME_WAIT）',
    prompt: '請說明 TCP 建立連線的三向交握流程與為何必須「三次」？另說明中斷連線四次揮手時，為何第二次 ACK 與第三次 FIN 不能合併，以及 TIME_WAIT 狀態的作用。',
    timeLimitMin: 8,
    keywords: ['SYN / SYN+ACK / ACK', '同步初始序號', '防範已失效舊連線', '全雙工 (Full-Duplex)', '半關閉 (Half-Close)', 'TIME_WAIT'],
    modelAnswer: `1. 三向交握（建立連線）：
(1) Client 送出 SYN（請求連線並攜帶初始序號）；
(2) Server 回覆 SYN + ACK（同意連線、確認序號並同步自身序號）；
(3) Client 送出 ACK（最終確認，雙方進入 Established 狀態）。
▶ 為何必須三次：確保雙向收發通道皆暢通並同步初始序號，同時防止「已失效的舊連線請求」延遲抵達伺服器而誤開連線、浪費資源。

2. 四次揮手（中斷連線）：
(1) Client 送出 FIN；(2) Server 回覆 ACK（進入半關閉 Half-Close 狀態，Server 仍可繼續傳送未完資料）；(3) Server 傳完資料後送出 FIN；(4) Client 回覆 ACK 並進入 TIME_WAIT。
▶ 不能合併原因：TCP 為「全雙工」通訊，雙方需各自獨立關閉傳送通道，故收到對方的 FIN 時僅能先回 ACK，待自身資料傳畢才能送出 FIN。
▶ TIME_WAIT 作用：確保最後一個 ACK 順利送達（若遺失可重傳），並讓網路中殘留的舊封包自然消逝，避免干擾後續新連線。`
  },
  {
    id: 'e02',
    module: 'm1',
    page: 'P.6–7, P.8',
    title: '5G 網路切片 ＋ SDN/NFV ＋ MEC 智慧工廠情境',
    prompt: '中華電信協助大型製造業建置「智慧工廠」，同時有 4K AR 遠端巡檢、AGV 無人搬運車控制與數萬顆環境感測器三種需求。請說明如何結合 5G 三大特性、網路切片、SDN/NFV 與 MEC 邊緣運算來設計解方。',
    timeLimitMin: 10,
    keywords: ['eMBB / uRLLC / mMTC', '網路切片 (Network Slicing)', 'SDN 控制與資料分離', 'NFV 網路功能虛擬化', 'MEC 邊緣運算低延遲'],
    modelAnswer: `1. 破題核心：透過 5G「網路切片」搭配 SDN/NFV 軟體化調度與 MEC 在地運算，在同一套實體基礎設施上切分出三條邏輯獨立的虛擬專網。

2. 對應需求設計：
(1) 4K AR 遠端巡檢 → 對應 eMBB（增強型行動寬頻），提供高達數 Gbps 的大頻寬傳輸高畫質影像。
(2) AGV 無人搬運車與機械手臂控制 → 對應 uRLLC（超可靠低延遲通訊，延遲 < 1ms），並將核心網使用者面（UPF）與 MEC（多接取邊緣運算）下沉至工廠機房，實現資料不回傳雲端、毫秒級即時控制並保障廠區機密不外洩。
(3) 萬顆環境溫濕度感測器 → 對應 mMTC（海量機器類通訊），支援每平方公里百萬級低功耗裝置同時連線。

3. 底層彈性支撐：透過 NFV 將網路功能軟體化跑在通用伺服器上，並以 SDN 中央控制器動態調配各切片頻寬與 QoS 優先權，兼顧維運彈性與成本效益。`
  },
  {
    id: 'e03',
    module: 'm4',
    page: 'P.3, P.28, P.46',
    title: '遠距辦公從傳統 VPN 轉型至零信任與 SASE',
    prompt: '某企業因混合辦公需求，發現傳統 VPN 存在「一旦連入內網即可橫向移動」與效能瓶頸問題。請說明如何導入零信任架構（Zero Trust）三大原則、SASE 與 FIDO/MFA 進行資安轉型。',
    timeLimitMin: 8,
    keywords: ['永不信任，始終驗證', '最小權限原則', '假設已被入侵 (微切分)', 'SASE (SD-WAN + SSE)', 'FIDO / Passkey 私鑰留本機'],
    modelAnswer: `1. 零信任架構（Zero Trust）三大核心原則：
(1) 顯式驗證（Verify Explicitly）：每次存取皆須驗證身分、裝置健康度與位置；
(2) 最小權限存取（Least Privilege）：僅授予完成任務所需的最小資源權限；
(3) 假設已被入侵（Assume Breach）：透過網路微切分（Micro-segmentation）隔離網段，阻斷駭客橫向移動。

2. 搭配 SASE 雲端安全邊緣：
捨棄將流量全數繞回總部的傳統 VPN，改採 SASE（結合 SD-WAN 智慧選路與 SSE 雲端資安服務如 ZTNA、SWG、CASB、FWaaS），讓各地遠距員工就近連上雲端安全節點進行驗證與流量清洗，兼顧存取速度與資安。

3. 強化身分驗證（MFA 與 FIDO）：
導入多因素驗證（知識／持有／生物特徵三要素選二），並採用 FIDO / Passkey 無密碼驗證（非對稱加密，生物特徵與私鑰僅留於使用者本機，伺服器只存公鑰），徹底防範釣魚網站與憑證外洩風險。`
  },
  {
    id: 'e04',
    module: 'm2',
    page: 'P.16, P.23, P.69',
    title: '企業導入生成式 AI 客服：RAG、SLM 與可信賴 AI',
    prompt: '企業計畫導入生成式 AI 客服，但面臨「模型產生幻覺胡說八道」、「內部機密外洩」與「雲端 API 成本過高」三大挑戰。請結合 RAG、SLM 與可解釋 AI（XAI）提出完整架構建議。',
    timeLimitMin: 8,
    keywords: ['幻覺 (Hallucination)', 'RAG (檢索增強生成)', '向量資料庫', 'SLM 小型語言模型', '地端/邊緣隱私', 'XAI 可解釋性'],
    modelAnswer: `1. 解決「幻覺」問題 → 導入 RAG（檢索增強生成）：
將企業最新規章、資費方案與 FAQ 切分並轉為向量存入向量資料庫。當客戶提問時，系統先檢索出最相關的正確文件段落，連同問題一起交給語言模型「照本宣科」生成回答，大幅降低編造事實（幻覺）並可附上資料來源供核對。

2. 解決「機密外洩與成本過高」 → 採用 SLM（小型語言模型）地端部署：
客服情境屬於特定領域任務，無須動用千億參數的雲端 LLM。改以參數較小的 SLM 部署於企業內部機房或邊緣設備，不僅推論成本低、回應快，更能確保客戶個資與商業機密完全不出內網。

3. 建立可信賴 AI 與 XAI（可解釋 AI）：
透過輸出引用來源、設定信心度門檻（低於門檻即轉接真人客服）以及人工審核機制（Human-in-the-loop），提升系統透明度、公平性與客戶信任感。`
  },
  {
    id: 'e05',
    module: 'm6',
    page: 'P.31–33',
    title: '虛擬機器 (VM) vs 容器 (Docker) 與 DevSecOps',
    prompt: '請比較傳統虛擬機器（VM）與容器技術（Docker）的架構與效能差異，並說明企業導入微服務與 DevSecOps「安全左移」的核心精神。',
    timeLimitMin: 8,
    keywords: ['Hypervisor / Guest OS', '共享宿主機 OS 核心', '秒級啟動 / 輕量化', 'Kubernetes (K8s)', '安全左移 (Shift Left)', 'SBOM / CI/CD'],
    modelAnswer: `1. VM 與 Docker 容器比較：
(1) 架構差異：VM 需透過 Hypervisor 模擬硬體，每台皆須安裝完整的客體作業系統（Guest OS）；Docker 容器則共享宿主機（Host OS）作業系統核心，僅封裝應用程式與相依套件。
(2) 體積與速度：VM 動輒數 GB、開機需數分鐘；Docker 僅數十 MB、可達秒級啟動與高密度部署，搭配 Kubernetes（K8s）進行自動化擴縮容與調度。

2. 微服務與 DevSecOps「安全左移」：
微服務將單體龐大系統拆分為獨立部署的小服務，配合 CI/CD 自動化整合與交付。DevSecOps 則強調「安全左移（Shift Left）」，將弱點掃描、靜態程式碼檢測（SAST）與軟體物料清單（SBOM）檢查直接嵌入開發初期的 CI/CD 管線中，在程式碼上線前即早攔截漏洞，而非等到維運階段才補救。`
  }
];
