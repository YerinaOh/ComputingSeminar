import './WireframePages.css'
import './LandingDashboard.css'

export default function SearchResultsPage() {
  return (
    <div className="search-page">
      {/* 검색 포털 영역 (메인 검색 화면) */}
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

      {/* 검색 결과 영역 */}
      <section className="search-results-section">
        <h2 className="search-results-heading">검색 결과</h2>
        <div className="wireframe-list">
          <div className="wireframe list-item">대학 카드 1 — AI 한 줄 평 + 아이콘</div>
          <div className="wireframe list-item">대학 카드 2 — AI 한 줄 평 + 아이콘</div>
          <div className="wireframe list-item">대학 카드 3 — AI 한 줄 평 + 아이콘</div>
        </div>
      </section>
    </div>
  )
}
