import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import './WireframePages.css'

export default function UniversityDetailPage() {
  const { name } = useParams()
  const decodedName = decodeURIComponent(name || '')
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchReports = async () => {
      if (!decodedName) return
      try {
        setLoading(true)
        setError('')
        const res = await fetch(`/api/university/${encodeURIComponent(decodedName)}`)
        if (!res.ok) {
          throw new Error(`상세 조회 실패: ${res.status}`)
        }
        const data = await res.json()
        setReports(Array.isArray(data.reports) ? data.reports : [])
      } catch (e) {
        setError(e.message || '상세 정보를 불러오는 중 오류가 발생했습니다.')
        setReports([])
      } finally {
        setLoading(false)
      }
    }
    fetchReports()
  }, [decodedName])

  return (
    <div className="wireframe-page">
      <h1 className="wireframe-page-title">대학 상세 — {decodedName}</h1>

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

      <div className="wireframe-section-label">원본 후기 리스트</div>
      <div className="wireframe-list">
        {loading && <div className="wireframe list-item">불러오는 중...</div>}
        {error && !loading && <div className="wireframe list-item">오류: {error}</div>}
        {!loading && !error && reports.length === 0 && (
          <div className="wireframe list-item">해당 대학의 후기를 찾을 수 없습니다.</div>
        )}
        {!loading && !error && reports.map((r, idx) => (
          <div key={idx} className="wireframe list-item">
            <strong>{r['제목'] || '(제목 없음)'}</strong>
            <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>
              {r['파견시작일']} ~ {r['파견종료일']}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
