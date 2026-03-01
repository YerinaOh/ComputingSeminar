import './WireframePages.css'

export default function MyPage() {
  return (
    <div className="wireframe-page">
      <h1 className="wireframe-page-title">4. 마이 페이지</h1>

      <div className="wireframe-section-label">스크랩한 후기</div>
      <div className="wireframe-list">
        <div className="wireframe list-item">스크랩 1</div>
        <div className="wireframe list-item">스크랩 2</div>
      </div>

      <div className="wireframe-section-label">작성한 후기 (예정)</div>
      <div className="wireframe wireframe-block" style={{ minHeight: 100 }}>
        작성한 후기 목록 / 작성 버튼
      </div>
    </div>
  )
}
