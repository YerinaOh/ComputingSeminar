import { useParams } from 'react-router-dom'
import './WireframePages.css'

export default function UniversityDetailPage() {
  const { id } = useParams()

  return (
    <div className="wireframe-page">
      <h1 className="wireframe-page-title">3. 대학 상세 — 대학 ID: {id}</h1>

      <div className="wireframe-section-label">AI 자동요약 (RAG)</div>
      <div className="wireframe wireframe-block" style={{ minHeight: 120 }}>
        요약 답변 영역 · 참고 후기 링크(🔗) (예정)
      </div>

      <div className="wireframe-section-label">카테고리별 HCI 대시보드</div>
      <div className="wireframe-dashboard">
        <div className="wireframe chart">주거 감성 차트</div>
        <div className="wireframe chart">수업 감성 차트</div>
        <div className="wireframe chart">물가 감성 차트</div>
      </div>

      <div className="wireframe-section-label">HCI 지도 검색 (예정)</div>
      <div className="wireframe wireframe-block" style={{ minHeight: 200 }}>
        지도 + 대학 핀 · 동선
      </div>
    </div>
  )
}
