import React from 'react';
import {
  Network,
  Cpu,
  Radio,
  ShieldCheck,
  BrainCircuit,
  Cloud,
  Sparkles,
} from 'lucide-react';

const MODULE_ICONS = {
  m3: Network,
  m6: Cpu,
  m1: Radio,
  m4: ShieldCheck,
  m2: BrainCircuit,
  m5: Cloud,
};

/**
 * 為特定高頻考點提供專屬 SVG 概念圖解，其餘考點提供結構化關鍵字視覺脈絡圖，
 * 確保 68 張閃卡皆具備清晰直覺的圖示輔助記憶。
 */
export default function TopicDiagram({ topic, modInfo }) {
  if (!topic) return null;

  const renderSpecificSvg = () => {
    switch (topic.id) {
      case 't62':
      case 't64':
        return (
          <svg viewBox="0 0 460 190" className="w-full h-auto max-h-52">
            <rect x="0" y="0" width="460" height="190" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              OSI 七層封裝與 TCP/IP 對照圖（傳送由上往下加標頭）
            </text>
            {/* L7-L5 */}
            <rect x="16" y="34" width="160" height="36" rx="6" fill="#E0F2FE" stroke="#0284C7" />
            <text x="96" y="50" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">L7 應用 / L6 表達(加密) / L5 會議</text>
            <text x="96" y="63" textAnchor="middle" fontSize="9" fill="#0369A1">HTTP / DNS / SSL</text>

            {/* L4 */}
            <rect x="16" y="76" width="160" height="24" rx="6" fill="#FEF3C7" stroke="#D97706" />
            <text x="96" y="92" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">L4 傳輸層：TCP / UDP</text>

            {/* L3 */}
            <rect x="16" y="106" width="160" height="24" rx="6" fill="#FEE2E2" stroke="#DC2626" />
            <text x="96" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B91C1C">L3 網路層：IP / ICMP</text>

            {/* L2 */}
            <rect x="16" y="136" width="160" height="22" rx="6" fill="#DCFCE7" stroke="#16A34A" />
            <text x="96" y="151" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803D">L2 資料連結：MAC</text>

            {/* L1 */}
            <rect x="16" y="164" width="160" height="20" rx="6" fill="#E2E8F0" stroke="#475569" />
            <text x="96" y="178" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">L1 實體層：光電訊號</text>

            {/* PDU & Devices */}
            <text x="200" y="56" fontSize="10" fontWeight="700" fill="#0369A1">⇄ TCP/IP：應用層</text>
            <text x="200" y="92" fontSize="10" fontWeight="700" fill="#B45309">→ PDU：區段 (Segment)</text>
            <text x="200" y="122" fontSize="10" fontWeight="700" fill="#B91C1C">→ PDU：封包 (Packet) ｜ Router</text>
            <text x="200" y="151" fontSize="10" fontWeight="700" fill="#15803D">→ PDU：訊框 (Frame) ｜ Switch</text>
            <text x="200" y="178" fontSize="10" fontWeight="700" fill="#334155">→ PDU：位元 (Bit) ｜ Hub</text>
          </svg>
        );

      case 't48':
        return (
          <svg viewBox="0 0 460 170" className="w-full h-auto max-h-48">
            <rect x="0" y="0" width="460" height="170" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              TCP 三向交握（建立連線，防範失效舊請求）
            </text>
            <rect x="40" y="36" width="80" height="24" rx="6" fill="#0B2545" />
            <text x="80" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">Client</text>
            <rect x="340" y="36" width="80" height="24" rx="6" fill="#0B2545" />
            <text x="380" y="52" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">Server</text>

            <line x1="80" y1="60" x2="80" y2="155" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="380" y1="60" x2="380" y2="155" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />

            {/* Step 1 */}
            <line x1="84" y1="74" x2="372" y2="92" stroke="#0284C7" strokeWidth="2" />
            <polygon points="376,92 367,87 368,96" fill="#0284C7" />
            <text x="230" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">1. SYN (同步初始序號)</text>

            {/* Step 2 */}
            <line x1="376" y1="106" x2="88" y2="124" stroke="#D97706" strokeWidth="2" />
            <polygon points="84,124 93,119 92,128" fill="#D97706" />
            <text x="230" y="109" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">2. SYN + ACK (同意並同步)</text>

            {/* Step 3 */}
            <line x1="84" y1="136" x2="372" y2="152" stroke="#16A34A" strokeWidth="2" />
            <polygon points="376,152 367,147 368,156" fill="#16A34A" />
            <text x="230" y="139" textAnchor="middle" fontSize="10" fontWeight="700" fill="#15803D">3. ACK → 進入 Established</text>
          </svg>
        );

      case 't49':
        return (
          <svg viewBox="0 0 460 185" className="w-full h-auto max-h-52">
            <rect x="0" y="0" width="460" height="185" rx="12" fill="#F8FAFC" />
            <text x="16" y="20" fontSize="11" fontWeight="700" fill="#0B2545">
              TCP 四次揮手（全雙工獨立關閉，不可合併第 2、3 步）
            </text>
            <rect x="40" y="30" width="76" height="22" rx="6" fill="#0B2545" />
            <text x="78" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">Client</text>
            <rect x="344" y="30" width="76" height="22" rx="6" fill="#0B2545" />
            <text x="382" y="45" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFF">Server</text>

            <line x1="78" y1="52" x2="78" y2="174" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />
            <line x1="382" y1="52" x2="382" y2="174" stroke="#94A3B8" strokeDasharray="4 3" strokeWidth="2" />

            <line x1="82" y1="64" x2="374" y2="78" stroke="#0284C7" strokeWidth="2" />
            <text x="230" y="65" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">1. FIN (Client 傳完了)</text>

            <line x1="378" y1="90" x2="86" y2="104" stroke="#D97706" strokeWidth="2" />
            <text x="230" y="91" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B45309">2. ACK (進入半關閉 Half-Close，Server 續傳)</text>

            <line x1="378" y1="118" x2="86" y2="132" stroke="#DC2626" strokeWidth="2" />
            <text x="230" y="119" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B91C1C">3. FIN (Server 也傳完了)</text>

            <line x1="82" y1="146" x2="374" y2="160" stroke="#16A34A" strokeWidth="2" />
            <text x="230" y="147" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">4. ACK → Client 進入 TIME_WAIT 等待</text>
          </svg>
        );

      case 't01':
        return (
          <svg viewBox="0 0 460 165" className="w-full h-auto max-h-48">
            <rect x="0" y="0" width="460" height="165" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              DHCP DORA 四步驟（UDP 67 Server / 68 Client）
            </text>
            {[
              { step: 'D', name: 'Discover', sub: '📢 必為廣播', x: 18, bg: '#FEE2E2', bd: '#DC2626', tx: '#991B1B' },
              { step: 'O', name: 'Offer', sub: '提供可用 IP', x: 128, bg: '#E0F2FE', bd: '#0284C7', tx: '#075985' },
              { step: 'R', name: 'Request', sub: '📢 必為廣播', x: 238, bg: '#FEE2E2', bd: '#DC2626', tx: '#991B1B' },
              { step: 'A', name: 'Ack', sub: '租約成立', x: 348, bg: '#DCFCE7', bd: '#16A34A', tx: '#166534' },
            ].map((item, i) => (
              <g key={item.step}>
                <rect x={item.x} y="42" width="92" height="68" rx="10" fill={item.bg} stroke={item.bd} strokeWidth="1.5" />
                <text x={item.x + 46} y="66" textAnchor="middle" fontSize="18" fontWeight="800" fill={item.tx}>{item.step}</text>
                <text x={item.x + 46} y="83" textAnchor="middle" fontSize="10" fontWeight="700" fill={item.tx}>{item.name}</text>
                <text x={item.x + 46} y="99" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={item.tx}>{item.sub}</text>
                {i < 3 && (
                  <text x={item.x + 101} y="80" textAnchor="middle" fontSize="14" fontWeight="800" fill="#64748B">→</text>
                )}
              </g>
            ))}
            <text x="230" y="135" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
              ⏳ 租期過半 (50%) 改用「單播」續租 ｜ ❌ 找不到伺服器拿 APIPA：169.254.X.X
            </text>
          </svg>
        );

      case 't68':
        return (
          <svg viewBox="0 0 460 165" className="w-full h-auto max-h-48">
            <rect x="0" y="0" width="460" height="165" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              CSMA/CD（有線 802.3）vs CSMA/CA（無線 802.11 隱藏節點）
            </text>
            {/* Left CD */}
            <rect x="16" y="36" width="204" height="114" rx="10" fill="#EFF6FF" stroke="#3B82F6" />
            <text x="118" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">CSMA/CD 碰撞偵測</text>
            <text x="118" y="76" textAnchor="middle" fontSize="10" fill="#1E3A8A">有線乙太網 (IEEE 802.3)</text>
            <text x="118" y="96" textAnchor="middle" fontSize="10" fill="#1E3A8A">先聽再傳 → 邊傳邊聽</text>
            <text x="118" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#DC2626">💥 撞到立刻停＋隨機退避</text>

            {/* Right CA */}
            <rect x="240" y="36" width="204" height="114" rx="10" fill="#FFF7ED" stroke="#EA580C" />
            <text x="342" y="56" textAnchor="middle" fontSize="11" fontWeight="700" fill="#C2410C">CSMA/CA 碰撞避免</text>
            <text x="342" y="76" textAnchor="middle" fontSize="10" fill="#7C2D12">無線 Wi-Fi (IEEE 802.11)</text>
            <circle cx="268" cy="108" r="14" fill="#FED7AA" stroke="#EA580C" />
            <text x="268" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9A3412">A</text>
            <circle cx="342" cy="108" r="14" fill="#EA580C" />
            <text x="342" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFF">AP</text>
            <circle cx="416" cy="108" r="14" fill="#FED7AA" stroke="#EA580C" />
            <text x="416" y="112" textAnchor="middle" fontSize="9" fontWeight="700" fill="#9A3412">C</text>
            <line x1="284" y1="108" x2="326" y2="108" stroke="#EA580C" strokeWidth="1.5" />
            <line x1="358" y1="108" x2="400" y2="108" stroke="#EA580C" strokeWidth="1.5" />
            <text x="342" y="138" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#C2410C">A/C 互不見 → 靠 RTS/CTS 預約</text>
          </svg>
        );

      case 't10':
        return (
          <svg viewBox="0 0 460 165" className="w-full h-auto max-h-48">
            <rect x="0" y="0" width="460" height="165" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              死結四必要條件（循環等待僵局）
            </text>
            <rect x="40" y="52" width="76" height="32" rx="16" fill="#DBEAFE" stroke="#2563EB" />
            <text x="78" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E40AF">程式 P1</text>
            <rect x="190" y="52" width="76" height="32" rx="16" fill="#FEE2E2" stroke="#DC2626" />
            <text x="228" y="72" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991B1B">程式 P2</text>

            <path d="M 118 60 Q 153 40 186 60" fill="none" stroke="#DC2626" strokeWidth="2" />
            <polygon points="189,61 180,55 182,63" fill="#DC2626" />
            <text x="153" y="45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#DC2626">等資源</text>

            <path d="M 188 78 Q 153 98 120 78" fill="none" stroke="#2563EB" strokeWidth="2" />
            <polygon points="117,77 126,83 124,75" fill="#2563EB" />
            <text x="153" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#2563EB">等資源</text>

            <text x="290" y="52" fontSize="10" fontWeight="700" fill="#0B2545">四條件缺一不可：</text>
            <text x="290" y="70" fontSize="9.5" fill="#334155">1. 互斥 (Mutual Exclusion)</text>
            <text x="290" y="86" fontSize="9.5" fill="#334155">2. 持有並等待 (Hold &amp; Wait)</text>
            <text x="290" y="102" fontSize="9.5" fill="#334155">3. 不可搶奪 (No Preemption)</text>
            <text x="290" y="118" fontSize="9.5" fill="#334155">4. 循環等待 (Circular Wait)</text>
            <text x="230" y="146" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B45309">
              解法：避免＝銀行家演算法 ｜ 忽略＝鴕鳥演算法（OS 常用）
            </text>
          </svg>
        );

      case 't32':
        return (
          <svg viewBox="0 0 460 175" className="w-full h-auto max-h-48">
            <rect x="0" y="0" width="460" height="175" rx="12" fill="#F8FAFC" />
            <text x="16" y="20" fontSize="11" fontWeight="700" fill="#0B2545">
              虛擬機器 (VM) vs 容器 (Docker) 架構堆疊比較
            </text>
            {/* VM */}
            <text x="115" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">傳統 VM（數 GB / 分鐘級）</text>
            <rect x="30" y="48" width="80" height="22" rx="4" fill="#E0E7FF" stroke="#4F46E5" />
            <text x="70" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3730A3">App A</text>
            <rect x="120" y="48" width="80" height="22" rx="4" fill="#E0E7FF" stroke="#4F46E5" />
            <text x="160" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="#3730A3">App B</text>
            <rect x="30" y="74" width="80" height="24" rx="4" fill="#FEE2E2" stroke="#DC2626" />
            <text x="70" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">Guest OS</text>
            <rect x="120" y="74" width="80" height="24" rx="4" fill="#FEE2E2" stroke="#DC2626" />
            <text x="160" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#991B1B">Guest OS</text>
            <rect x="30" y="102" width="170" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" />
            <text x="115" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400E">Hypervisor 虛擬化層</text>
            <rect x="30" y="128" width="170" height="22" rx="4" fill="#CBD5E1" />
            <text x="115" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E293B">實體硬體 + Host OS</text>

            {/* Docker */}
            <text x="345" y="40" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369A1">Docker 容器（數 MB / 秒級）</text>
            <rect x="260" y="74" width="80" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" />
            <text x="300" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">Container A</text>
            <rect x="350" y="74" width="80" height="24" rx="4" fill="#DCFCE7" stroke="#16A34A" />
            <text x="390" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#166534">Container B</text>
            <rect x="260" y="102" width="170" height="22" rx="4" fill="#E0F2FE" stroke="#0284C7" />
            <text x="345" y="117" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#075985">Docker Engine (無 Guest OS)</text>
            <rect x="260" y="128" width="170" height="22" rx="4" fill="#CBD5E1" />
            <text x="345" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1E293B">實體硬體 + 共享 Host OS 核心</text>
          </svg>
        );

      case 't57':
        return (
          <svg viewBox="0 0 460 155" className="w-full h-auto max-h-44">
            <rect x="0" y="0" width="460" height="155" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              PON 被動光纖網路（Splitter 分光器不需外部電源）
            </text>
            <rect x="20" y="54" width="90" height="44" rx="8" fill="#0B2545" />
            <text x="65" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF">OLT</text>
            <text x="65" y="88" textAnchor="middle" fontSize="8.5" fill="#BAE6FD">電信機房局端</text>

            <line x1="110" y1="76" x2="178" y2="76" stroke="#0284C7" strokeWidth="3" />

            <polygon points="180,50 245,76 180,102" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
            <text x="205" y="79" textAnchor="middle" fontSize="9" fontWeight="700" fill="#92400E">Splitter</text>
            <text x="212" y="118" textAnchor="middle" fontSize="9" fontWeight="700" fill="#B45309">⚡ 零供電「被動」</text>

            <line x1="245" y1="76" x2="310" y2="48" stroke="#0284C7" strokeWidth="2" />
            <line x1="245" y1="76" x2="310" y2="76" stroke="#0284C7" strokeWidth="2" />
            <line x1="245" y1="76" x2="310" y2="104" stroke="#0284C7" strokeWidth="2" />

            {[36, 64, 92].map((y, idx) => (
              <g key={y}>
                <rect x="312" y={y} width="122" height="22" rx="5" fill="#DCFCE7" stroke="#16A34A" />
                <text x="373" y={y + 15} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#166534">
                  ONU / ONT 用戶端 {idx + 1}
                </text>
              </g>
            ))}
          </svg>
        );

      case 't16':
        return (
          <svg viewBox="0 0 460 155" className="w-full h-auto max-h-44">
            <rect x="0" y="0" width="460" height="155" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              RAG 檢索增強生成（對抗 LLM 幻覺首選）
            </text>
            <rect x="16" y="54" width="84" height="44" rx="8" fill="#E0F2FE" stroke="#0284C7" />
            <text x="58" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">1. 使用者</text>
            <text x="58" y="88" textAnchor="middle" fontSize="9" fill="#0369A1">提出問題</text>

            <text x="112" y="80" fontSize="14" fontWeight="800" fill="#64748B">→</text>

            <rect x="126" y="44" width="106" height="64" rx="8" fill="#FEF3C7" stroke="#D97706" />
            <text x="179" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#92400E">2. 向量資料庫</text>
            <text x="179" y="82" textAnchor="middle" fontSize="9" fill="#92400E">檢索企業最新</text>
            <text x="179" y="96" textAnchor="middle" fontSize="9" fill="#92400E">正確知識段落</text>

            <text x="244" y="80" fontSize="14" fontWeight="800" fill="#64748B">→</text>

            <rect x="258" y="44" width="90" height="64" rx="8" fill="#EDE9FE" stroke="#7C3AED" />
            <text x="303" y="70" textAnchor="middle" fontSize="10" fontWeight="700" fill="#5B21B6">3. LLM</text>
            <text x="303" y="86" textAnchor="middle" fontSize="9" fill="#5B21B6">照本宣科生成</text>

            <text x="358" y="80" fontSize="14" fontWeight="800" fill="#64748B">→</text>

            <rect x="370" y="54" width="76" height="44" rx="8" fill="#DCFCE7" stroke="#16A34A" />
            <text x="408" y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#166534">有憑有據</text>
            <text x="408" y="88" textAnchor="middle" fontSize="9" fill="#166534">附來源回答</text>
          </svg>
        );

      case 't66':
      case 't67':
        return (
          <svg viewBox="0 0 460 155" className="w-full h-auto max-h-44">
            <rect x="0" y="0" width="460" height="155" rx="12" fill="#F8FAFC" />
            <text x="16" y="22" fontSize="11" fontWeight="700" fill="#0B2545">
              IoT 雙雄比較：MQTT (TCP+Broker) vs CoAP (UDP+直連)
            </text>
            <rect x="16" y="38" width="206" height="102" rx="10" fill="#E0F2FE" stroke="#0284C7" />
            <text x="119" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">MQTT（Pub / Sub）</text>
            <text x="119" y="78" textAnchor="middle" fontSize="10" fill="#0C4A6E">發佈者 → [Broker 仲介] → 訂閱者</text>
            <text x="119" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0369A1">底層 TCP｜最小標頭 2 bytes</text>
            <text x="119" y="118" textAnchor="middle" fontSize="9.5" fill="#0C4A6E">支援 QoS 0 / 1 / 2</text>

            <rect x="238" y="38" width="206" height="102" rx="10" fill="#DCFCE7" stroke="#16A34A" />
            <text x="341" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#15803D">CoAP（Request / Response）</text>
            <text x="341" y="78" textAnchor="middle" fontSize="10" fill="#14532D">裝置 ⇄ 伺服器（無 Broker）</text>
            <text x="341" y="98" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#15803D">底層 UDP｜免三向交握極省電</text>
            <text x="341" y="118" textAnchor="middle" fontSize="9.5" fill="#14532D">GET / POST 與 HTTP 相容</text>
          </svg>
        );

      default:
        return null;
    }
  };

  const specificSvg = renderSpecificSvg();
  const ModIcon = MODULE_ICONS[topic.module] || Sparkles;

  if (specificSvg) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-3 overflow-hidden">
        {specificSvg}
      </div>
    );
  }

  // 所有其餘考點皆呈現「視覺化概念脈絡圖卡」
  return (
    <div className="rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-sky-50/60 p-4">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-600 mb-3">
        <span
          className="w-6 h-6 rounded-lg flex items-center justify-center text-white shrink-0"
          style={{ backgroundColor: modInfo?.color || '#0B2545' }}
        >
          <ModIcon className="w-3.5 h-3.5" />
        </span>
        <span>概念視覺脈絡圖（核心考點 → 必背關鍵字）</span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="px-3 py-1.5 rounded-xl bg-[#0B2545] text-white text-xs font-bold shadow-xs">
          {topic.title}
        </div>
        <span className="text-slate-400 font-bold">➔</span>
        {topic.keywords.map((kw, idx) => (
          <React.Fragment key={kw}>
            <div className="px-2.5 py-1.5 rounded-xl bg-white border border-sky-200 text-sky-900 text-xs font-semibold shadow-2xs">
              {kw}
            </div>
            {idx < topic.keywords.length - 1 && (
              <span className="text-slate-300 text-xs font-bold">·</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
