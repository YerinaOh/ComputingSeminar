import { useState } from 'react'
import { Link } from 'react-router-dom'
import './WireframePages.css'
import './LandingDashboard.css'
import './SearchResultsPage.css'

// 목업 검색 결과 (추후 API 연동)
const MOCK_RESULTS = [
  { id: 1, university: 'UC Berkeley', country: '미국', summary: '기숙사 채광 좋고 캠퍼스 생활 만족도 높음. 수업 난이도는 보통.', reportCount: 42 },
  { id: 2, university: 'University of Edinburgh', country: '영국', summary: '에든버러 날씨·물가 후기 많음. 어학 연수와 교환 동시 고려하기 좋음.', reportCount: 38 },
  { id: 3, university: 'Waseda University', country: '일본', summary: '도쿄 생활비, 기숙사, 일본어 수업 관련 후기가 풍부함.', reportCount: 31 },
  { id: 4, university: 'University of Sydney', country: '호주', summary: '호주 생활비·취업·캠퍼스 위치에 대한 실질적 정보가 많음.', reportCount: 28 },
  { id: 5, university: 'LMU Munich', country: '독일', summary: '독일어 수업, 기숙사, 유럽 여행 팁이 자주 언급됨.', reportCount: 24 },
]

const FILTER_COUNTRIES = ['전체', '미국', '영국', '일본', '독일', '호주', '프랑스']

export default function SearchResultsPage() {
  const [query, setQuery] = useState('')
  const [countryFilter, setCountryFilter] = useState('전체')
  const [sortBy, setSortBy] = useState('relevance')

  return (
    <div className="search-page">
      <section className="search-portal">
        <div className="search-portal-inner">
          <label htmlFor="portal-search" className="search-portal-label">교환학생 후기 검색</label>
          <form className="search-portal-form" onSubmit={(e) => e.preventDefault()}>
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
            <li><button type="button" className="hashtag-pill">#대도시_로망</button></li>
            <li><button type="button" className="hashtag-pill">#기숙사_채광맛집</button></li>
            <li><button type="button" className="hashtag-pill">#현지_어학</button></li>
            <li><button type="button" className="hashtag-pill">#저렴한_물가</button></li>
            <li><button type="button" className="hashtag-pill">#치안_안전</button></li>
          </ul>
        </div>
      </section>

      <section className="search-results-section">
        <div className="search-results-header">
          <h2 className="search-results-heading">검색 결과</h2>
          <span className="search-results-count">총 {MOCK_RESULTS.length}건</span>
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

        <ul className="search-result-list">
          {MOCK_RESULTS.map((item) => (
            <li key={item.id} className="search-result-card">
              <div className="search-result-main">
                <h3 className="search-result-title">
                  <Link to={`/university/${item.id}`} className="search-result-title-link">
                    {item.university}
                  </Link>
                </h3>
                <span className="search-result-country">{item.country}</span>
                <p className="search-result-summary">{item.summary}</p>
                <span className="search-result-meta">후기 {item.reportCount}건</span>
              </div>
              <Link to={`/university/${item.id}`} className="search-result-cta">자세히 보기 →</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
