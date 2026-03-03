import './MapPage.css'

export default function MapPage() {
  return (
    <div className="map-page">
      <header className="map-page-header">
        <h2 className="map-page-title">지도</h2>
        <div className="map-page-actions">
          <button type="button" className="btn-secondary">Filter</button>
        </div>
      </header>
      <div className="map-container">
        <div className="map-placeholder">
          <svg className="map-placeholder-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
            <line x1="8" y1="2" x2="8" y2="18" />
            <line x1="16" y1="6" x2="16" y2="22" />
          </svg>
          <p>교환학생 파견 지역 지도</p>
          <span className="map-placeholder-hint">위치 기반 시각화 (추후 연동)</span>
        </div>
      </div>
    </div>
  )
}
