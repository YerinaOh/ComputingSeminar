import './WireframePages.css'

export default function SearchResultsPage() {
  return (
    <div className="wireframe-page">
      <h1 className="wireframe-page-title">2. 검색 결과 페이지</h1>

      <div className="wireframe wireframe-search" style={{ height: 48 }}>
        검색어 표시 / 필터 영역 (예정)
      </div>

      <div className="wireframe-section-label">AI 매칭 리스트</div>
      <div className="wireframe-list">
        <div className="wireframe list-item">대학 카드 1 — AI 한 줄 평 + 아이콘</div>
        <div className="wireframe list-item">대학 카드 2 — AI 한 줄 평 + 아이콘</div>
        <div className="wireframe list-item">대학 카드 3 — AI 한 줄 평 + 아이콘</div>
      </div>
    </div>
  )
}
