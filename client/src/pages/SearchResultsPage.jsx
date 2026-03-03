import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './WireframePages.css'
import './LandingDashboard.css'
import './SearchResultsPage.css'

const FILTER_COUNTRIES = ['전체', '미국', '영국', '일본', '독일', '호주', '프랑스']

export default function SearchResultsPage() {
  const [query, setQuery] = useState('')
  const [countryFilter, setCountryFilter] = useState('전체')
  const [sortBy, setSortBy] = useState('relevance')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const performSearch = async (q) => {
    const trimmed = q.trim()
    if (!trimmed) {
      setResults([])
      setError('')
      return
    }
    try {
      setLoading(true)
      setError('')
      const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`)
      if (!res.ok) {
        throw new Error(`검색 요청 실패: ${res.status}`)
      }
      const data = await res.json()
      setResults(Array.isArray(data.results) ? data.results : [])
    } catch (e) {
      setError(e.message || '검색 중 오류가 발생했습니다.')
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    performSearch(query)
  }

  const handleHashtagClick = (value) => {
    setQuery(value)
    performSearch(value)
  }

  useEffect(() => {
    // 초기에 아무 것도 검색하지 않고 비워둔다.
  }, [])

  return (
    <div className="search-page">
      <section className="search-portal">
        <div className="search-portal-inner">
          <label htmlFor="portal-search" className="search-portal-label">교환학생 후기 검색</label>
          <form className="search-portal-form" onSubmit={handleSubmit}>
            <span className="search-portal-icon" aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
            </span>
            <input
              id="portal-search"
              type="search"
              className="search-portal-input"
              placeholder="예: UC Berkeley 기숙사 후기, 영국 생활비, 도쿄 어학연수"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="search-portal-btn">검색</button>
          </form>
          <p className="search-portal-tagline">자연어로 질문하면 AI가 후기에서 답을 찾아줘요</p>
        </div>
        <div className="hashtag-area">
          <span className="hashtag-label">인기 키워드</span>
          <ul className="hashtag-list">
            <li><button type="button" className="hashtag-pill" onClick={() => handleHashtagClick('뉴욕 기숙사')}>#대도시_로망</button></li>
            <li><button type="button" className="hashtag-pill" onClick={() => handleHashtagClick('기숙사')}>#기숙사_채광맛집</button></li>
            <li><button type="button" className="hashtag-pill" onClick={() => handleHashtagClick('어학')}>#현지_어학</button></li>
            <li><button type="button" className="hashtag-pill" onClick={() => handleHashtagClick('생활비')}>#저렴한_물가</button></li>
            <li><button type="button" className="hashtag-pill" onClick={() => handleHashtagClick('치안')}>#치안_안전</button></li>
          </ul>
        </div>
      </section>

      <section className="search-results-section">
        <div className="search-results-header">
          <h2 className="search-results-heading">검색 결과</h2>
          <span className="search-results-count">총 {results.length}건</span>
        </div>

        <div className="search-filters">
          <div className="search-filter-group">
            <span className="search-filter-label">국가</span>
            <div className="search-filter-pills">
              {FILTER_COUNTRIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`search-filter-pill ${countryFilter === c ? 'active' : ''}`}
                  onClick={() => setCountryFilter(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="search-filter-group">
            <span className="search-filter-label">정렬</span>
            <select
              className="search-sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="relevance">관련도 순</option>
              <option value="latest">최신순</option>
              <option value="reports">후기 많은 순</option>
            </select>
          </div>
        </div>

        {error && <p className="search-error">{error}</p>}
        {loading ? (
          <p className="search-loading">검색 중입니다...</p>
        ) : (
          <ul className="search-result-list">
            {results.map((item, index) => {
              const universityName = item['대학명'] || '알 수 없는 대학'
              const title = item['제목'] || '(제목 없음)'
              const start = item['파견시작일'] || ''
              const end = item['파견종료일'] || ''
              const period = start && end ? `${start} ~ ${end}` : ''
              const detailPath = `/university/${encodeURIComponent(universityName)}`
              return (
                <li key={index} className="search-result-card">
                  <div className="search-result-main">
                    <h3 className="search-result-title">
                      <Link to={detailPath} className="search-result-title-link">
                        {universityName}
                      </Link>
                    </h3>
                    <span className="search-result-country">{period}</span>
                    <p className="search-result-summary">{title}</p>
                  </div>
                  <Link to={detailPath} className="search-result-cta">자세히 보기 →</Link>
                </li>
              )
            })}
          </ul>
        )}
      </section>
    </div>
  )
}
