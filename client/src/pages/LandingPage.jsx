import { useEffect, useState } from 'react'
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

/* 전문가 스타일: 연세블루 단일 톤 + 회색 계열 */
const CHART_BLUE = '#003876'
const CHART_GRAY_SCALE = ['#003876', '#334d6b', '#4a6582', '#5c7590', '#6e849e', '#8b9cad', '#94a3b8', '#cbd5e1', '#e2e8f0']

function truncate(str, maxLen) {
  if (!str || typeof str !== 'string') return ''
  return str.length <= maxLen ? str : str.slice(0, maxLen) + '…'
}

export default function LandingPage() {
  const [dashboard, setDashboard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    async function fetchDashboard() {
      try {
        setError('')
        const res = await fetch('/api/dashboard')
        if (!res.ok) throw new Error(`대시보드 조회 실패: ${res.status}`)
        const data = await res.json()
        if (!cancelled) setDashboard(data)
      } catch (e) {
        if (!cancelled) setError(e.message || '대시보드 데이터를 불러오지 못했습니다.')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    fetchDashboard()
    return () => { cancelled = true }
  }, [])

  const total = dashboard?.total ?? 0
  const yearlyData = dashboard?.yearly ?? []
  const byCountryRaw = dashboard?.byCountry ?? []
  const countryData = byCountryRaw.map((d, i) => ({
    name: d.name,
    value: d.value,
    color: CHART_GRAY_SCALE[i % CHART_GRAY_SCALE.length],
  }))
  if (countryData.length > 0) countryData[0].color = CHART_BLUE
  const topUniversities = dashboard?.topUniversities ?? []
  const recentList = dashboard?.recent ?? []
  const quickStats = [
    { label: '참여 국가 수', value: String(dashboard?.numCountries ?? '-') },
    { label: '제휴 대학 수', value: String(dashboard?.numUniversities ?? '-') },
    { label: '평균 파견 기간', value: '5.2개월' },
  ]

  if (loading) {
    return (
      <div className="wireframe-page landing-page dashboard-page">
        <p className="dashboard-loading">대시보드 불러오는 중...</p>
      </div>
    )
  }
  if (error) {
    return (
      <div className="wireframe-page landing-page dashboard-page">
        <p className="dashboard-error">{error}</p>
      </div>
    )
  }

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
          <span className="kpi-value">{total.toLocaleString()}</span>
          <span className="kpi-label">총 보고서 수</span>
        </div>
        <div className="quick-stats">
          {quickStats.map((s) => (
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
              <LineChart data={yearlyData} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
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
                  data={countryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                  label={false}
                >
                  {countryData.map((entry, i) => (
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
                data={topUniversities}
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
          {recentList.map((r, i) => {
            const title = r['제목'] || '(제목 없음)'
            const uni = (r['대학명'] || '').trim()
            const endDate = (r['파견종료일'] || r['파견시작일'] || '').slice(0, 7)
            const excerptText = r['교환대학의 크기, 지리적 위치, 기후 등'] || r['제목'] || ''
            const excerpt = truncate(excerptText, 80)
            const detailPath = `/university/${encodeURIComponent(uni)}`
            return (
              <article key={i} className="review-card">
                <h4 className="review-card-title">
                  <Link to={detailPath}>{title}</Link>
                </h4>
                <p className="review-card-excerpt">{excerpt}</p>
                <div className="review-card-meta">{uni} · {endDate}</div>
                <Link to={detailPath} className="review-card-link">자세히 보기 →</Link>
              </article>
            )
          })}
        </div>
      </section>

    </div>
  )
}
