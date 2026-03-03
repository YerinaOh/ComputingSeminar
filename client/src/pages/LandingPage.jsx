import { Link } from 'react-router-dom'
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

/* 전문가 스타일: 연세블루 단일 톤 + 회색 계열 */
const CHART_BLUE = '#003876'
const CHART_GRAY_SCALE = ['#003876', '#334d6b', '#4a6582', '#5c7590', '#6e849e', '#8b9cad', '#94a3b8', '#cbd5e1', '#e2e8f0']

const COUNTRY_DATA = [
  { name: '미국', value: 2841, color: CHART_BLUE },
  { name: '영국', value: 1523, color: CHART_GRAY_SCALE[1] },
  { name: '독일', value: 1204, color: CHART_GRAY_SCALE[2] },
  { name: '일본', value: 987, color: CHART_GRAY_SCALE[3] },
  { name: '호주', value: 876, color: CHART_GRAY_SCALE[4] },
  { name: '프랑스', value: 754, color: CHART_GRAY_SCALE[5] },
  { name: '캐나다', value: 612, color: CHART_GRAY_SCALE[6] },
  { name: '중국', value: 534, color: CHART_GRAY_SCALE[7] },
  { name: '기타', value: 1151, color: CHART_GRAY_SCALE[8] },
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

const RECENT_REVIEWS = [
  { title: 'UC Berkeley 한 학기 교환 후기', excerpt: '캠퍼스 생활, 수업 난이도, 기숙사 정보까지. 현지에서 느낀 생생한 경험을 공유합니다.', country: '미국', date: '2024.02' },
  { title: '에든버러 대학교 겨울 단기 프로그램', excerpt: '영국 현지 어학과 문화 체험. 비용과 준비 과정을 상세히 정리했습니다.', country: '영국', date: '2024.01' },
  { title: '와세다 대학 교환학생 수기', excerpt: '도쿄 생활, 일본어 수업, 아르바이트까지. 일본 유학을 고민한다면 참고하세요.', country: '일본', date: '2023.12' },
]

export default function LandingPage() {
  return (
    <div className="wireframe-page landing-page dashboard-page">
      <header className="dashboard-header">
        <h2 className="dashboard-app-name">연세대 교환학생 후기</h2>
      </header>

      {/* 이용 안내 */}
      <section className="dashboard-guide">
        <p className="dashboard-guide-text">
          후기를 찾으려면 왼쪽 <strong>Search</strong> 메뉴를 이용하세요. 자연어로 질문하면 AI가 후기에서 답을 찾아줘요.
        </p>
      </section>

      {/* 빠른 이동: 지도 + 인기 국가 */}
      <section className="dashboard-section dashboard-shortcuts">
        <Link to="/map" className="shortcut-card shortcut-card-map">
          <div className="shortcut-card-header">
            <span className="shortcut-card-icon">🗺️</span>
            <span className="shortcut-card-title">파견 지역 보기</span>
          </div>
          <span className="shortcut-card-desc">지도에서 전 세계 파견 대학을 확인하세요</span>
        </Link>
        <div className="shortcut-card shortcut-card-links">
          <div className="shortcut-card-header">
            <span className="shortcut-card-icon">🌍</span>
            <span className="shortcut-card-title">인기 파견국 빠른 이동</span>
          </div>
          <div className="shortcut-links">
            <Link to="/search" className="shortcut-link-pill">미국</Link>
            <Link to="/search" className="shortcut-link-pill">영국</Link>
            <Link to="/search" className="shortcut-link-pill">일본</Link>
            <Link to="/search" className="shortcut-link-pill">독일</Link>
            <Link to="/search" className="shortcut-link-pill">호주</Link>
          </div>
        </div>
      </section>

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
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: '#64748b' }} stroke="#94a3b8" />
                <YAxis tick={{ fontSize: 12, fill: '#64748b' }} stroke="#94a3b8" />
                <Tooltip formatter={(v) => [v, '파견 수']} contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }} labelStyle={{ color: '#1e293b' }} />
                <Line type="monotone" dataKey="count" stroke={CHART_BLUE} strokeWidth={2} dot={{ r: 4, fill: CHART_BLUE }} name="파견 수" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="dashboard-card">
          <h3 className="dashboard-card-title">국가별 파견 분포</h3>
          <div className="chart-wrap chart-pie">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart margin={{ right: 120 }}>
                <Pie
                  data={COUNTRY_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                  label={false}
                >
                  {COUNTRY_DATA.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, _name, props) => [
                    value.toLocaleString(),
                    `${props?.payload?.name ?? ''} (건)`,
                  ]}
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: 8,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  }}
                />
                <Legend wrapperStyle={{ color: '#475569' }} layout="vertical" align="right" verticalAlign="middle" />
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
                data={TOP_UNIVERSITIES}
                layout="vertical"
                margin={{ top: 8, right: 24, left: 100, bottom: 8 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} stroke="#94a3b8" />
                <YAxis type="category" dataKey="name" width={96} tick={{ fontSize: 11, fill: '#64748b' }} stroke="#94a3b8" />
                <Tooltip formatter={(v) => [v, '건']} contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: 8, boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }} />
                <Bar dataKey="count" fill={CHART_BLUE} radius={[0, 4, 4, 0]} name="파견 수" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 최근 등록 후기 */}
      <section className="dashboard-section review-cards-section">
        <h3 className="section-title">최근 등록 후기</h3>
        <div className="review-cards-grid">
          {RECENT_REVIEWS.map((card, i) => (
            <article key={i} className="review-card">
              <h4 className="review-card-title">{card.title}</h4>
              <p className="review-card-excerpt">{card.excerpt}</p>
              <div className="review-card-meta">{card.country} · {card.date}</div>
              <a href="#" className="review-card-link">자세히 보기 →</a>
            </article>
          ))}
        </div>
      </section>

    </div>
  )
}
