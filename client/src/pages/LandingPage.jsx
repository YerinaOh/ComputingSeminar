import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts'
import './WireframePages.css'
import './LandingDashboard.css'

// 목업 데이터 (추후 API로 교체)
const TOTAL_REPORTS = 10482

const YEARLY_DATA = [
  { year: '2012', count: 412 },
  { year: '2013', count: 498 },
  { year: '2014', count: 623 },
  { year: '2015', count: 701 },
  { year: '2016', count: 789 },
  { year: '2017', count: 852 },
  { year: '2018', count: 934 },
  { year: '2019', count: 987 },
  { year: '2020', count: 612 },
  { year: '2021', count: 534 },
  { year: '2022', count: 891 },
  { year: '2023', count: 1024 },
  { year: '2024', count: 1124 },
]

const COUNTRY_DATA = [
  { name: '미국', value: 2841, color: '#4f46e5' },
  { name: '영국', value: 1523, color: '#0ea5e9' },
  { name: '독일', value: 1204, color: '#06b6d4' },
  { name: '일본', value: 987, color: '#ec4899' },
  { name: '호주', value: 876, color: '#f59e0b' },
  { name: '프랑스', value: 754, color: '#8b5cf6' },
  { name: '캐나다', value: 612, color: '#10b981' },
  { name: '중국', value: 534, color: '#ef4444' },
  { name: '기타', value: 1151, color: '#64748b' },
]

const TOP_UNIVERSITIES = [
  { name: 'UC Berkeley', count: 342 },
  { name: 'University of Edinburgh', count: 298 },
  { name: 'Waseda University', count: 276 },
  { name: 'University of Sydney', count: 254 },
  { name: 'LMU Munich', count: 231 },
  { name: 'King\'s College London', count: 218 },
  { name: 'University of Melbourne', count: 198 },
  { name: 'Sciences Po Paris', count: 187 },
  { name: 'University of British Columbia', count: 176 },
  { name: 'Peking University', count: 165 },
]

const QUICK_STATS = [
  { label: '참여 국가 수', value: '42' },
  { label: '제휴 대학 수', value: '312' },
  { label: '평균 파견 기간', value: '5.2개월' },
]

export default function LandingPage() {
  return (
    <div className="wireframe-page landing-page">
      {/* 검색 영역 */}
      <div className="wireframe wireframe-search landing-search">
        AI RAG 검색바 — 자연어로 질문해 보세요
      </div>
      <div className="wireframe wireframe-keywords landing-keywords">
        #대도시_로망 · #기숙사_채광맛집 · #현지_어학 · #저렴한_물가 · #치안_안전
      </div>

      {/* 대시보드: 총 보고서 수 */}
      <section className="dashboard-section">
        <h2 className="dashboard-heading">교환학생 후기 현황</h2>
        <div className="kpi-total">
          <span className="kpi-value">{TOTAL_REPORTS.toLocaleString()}</span>
          <span className="kpi-label">총 보고서 수</span>
        </div>
        <div className="quick-stats">
          {QUICK_STATS.map((s) => (
            <div key={s.label} className="quick-stat-card">
              <span className="quick-stat-value">{s.value}</span>
              <span className="quick-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 연도별 파견 현황 + 국가별 분포 */}
      <section className="dashboard-section dashboard-grid-2">
        <div className="dashboard-card">
          <h3 className="dashboard-card-title">연도별 파견 현황</h3>
          <div className="chart-wrap chart-line">
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={YEARLY_DATA} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} stroke="#64748b" />
                <YAxis tick={{ fontSize: 12 }} stroke="#64748b" />
                <Tooltip formatter={(v) => [v, '파견 수']} />
                <Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} name="파견 수" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="dashboard-card">
          <h3 className="dashboard-card-title">국가별 파견 분포</h3>
          <div className="chart-wrap chart-pie">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={COUNTRY_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {COUNTRY_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v) => [v.toLocaleString(), '건']} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Top 10 대학 */}
      <section className="dashboard-section">
        <div className="dashboard-card">
          <h3 className="dashboard-card-title">가장 많이 간 대학 순위 (Top 10)</h3>
          <div className="chart-wrap chart-bar-h">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart
                data={[...TOP_UNIVERSITIES].reverse()}
                layout="vertical"
                margin={{ top: 8, right: 24, left: 100, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11 }} stroke="#64748b" />
                <YAxis type="category" dataKey="name" width={96} tick={{ fontSize: 11 }} stroke="#64748b" />
                <Tooltip formatter={(v) => [v, '건']} />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 4, 4, 0]} name="파견 수" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 실시간 화제의 선배 후기 */}
      <section className="dashboard-section">
        <h3 className="dashboard-card-title">실시간 화제의 선배 후기</h3>
        <div className="wireframe-cards">
          <div className="wireframe card">후기 카드 1</div>
          <div className="wireframe card">후기 카드 2</div>
          <div className="wireframe card">후기 카드 3</div>
        </div>
      </section>
    </div>
  )
}
