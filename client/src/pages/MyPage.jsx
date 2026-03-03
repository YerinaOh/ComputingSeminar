import { Link } from 'react-router-dom'
import './WireframePages.css'
import './LandingDashboard.css'
import './MyPage.css'

// 목업: 스크랩한 후기 (추후 API 연동)
const MOCK_SCRAPS = [
  { id: 1, title: 'UC Berkeley 한 학기 교환 후기', university: 'UC Berkeley', country: '미국', date: '2024.02' },
  { id: 2, title: '에든버러 대학교 겨울 단기 프로그램', university: 'University of Edinburgh', country: '영국', date: '2024.01' },
]

// 목업: 작성한 후기 (추후 API 연동)
const MOCK_MY_REVIEWS = [
  { id: 1, title: '와세다 대학 교환학생 수기', university: 'Waseda University', country: '일본', date: '2023.12', status: '게시됨' },
]

export default function MyPage() {
  return (
    <div className="mypage">
      <header className="mypage-header">
        <h1 className="mypage-title">마이 페이지</h1>
      </header>

      {/* 프로필 카드 */}
      <section className="mypage-section mypage-profile">
        <div className="profile-card">
          <div className="profile-avatar" aria-hidden>👤</div>
          <div className="profile-info">
            <h2 className="profile-name">연세인</h2>
            <p className="profile-email">user@yonsei.ac.kr</p>
            <p className="profile-desc">교환학생 후기를 검색하고 스크랩해 보세요.</p>
          </div>
        </div>
      </section>

      {/* 스크랩한 후기 */}
      <section className="mypage-section">
        <h2 className="mypage-section-title">스크랩한 후기</h2>
        {MOCK_SCRAPS.length > 0 ? (
          <ul className="mypage-card-list">
            {MOCK_SCRAPS.map((item) => (
              <li key={item.id} className="mypage-card">
                <div className="mypage-card-main">
                  <h3 className="mypage-card-title">
                    <Link to={`/university/${item.id}`}>{item.title}</Link>
                  </h3>
                  <span className="mypage-card-meta">{item.university} · {item.country} · {item.date}</span>
                </div>
                <div className="mypage-card-actions">
                  <Link to={`/university/${item.id}`} className="mypage-card-link">보기</Link>
                  <button type="button" className="mypage-card-btn-ghost">스크랩 해제</button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mypage-empty">
            <p>스크랩한 후기가 없습니다.</p>
            <Link to="/search" className="mypage-empty-cta">검색에서 후기 찾기</Link>
          </div>
        )}
      </section>

      {/* 작성한 후기 */}
      <section className="mypage-section">
        <h2 className="mypage-section-title">작성한 후기</h2>
        {MOCK_MY_REVIEWS.length > 0 ? (
          <ul className="mypage-card-list">
            {MOCK_MY_REVIEWS.map((item) => (
              <li key={item.id} className="mypage-card">
                <div className="mypage-card-main">
                  <h3 className="mypage-card-title">
                    <Link to={`/university/${item.id}`}>{item.title}</Link>
                  </h3>
                  <span className="mypage-card-meta">{item.university} · {item.country} · {item.date}</span>
                  <span className="mypage-card-status">{item.status}</span>
                </div>
                <div className="mypage-card-actions">
                  <Link to={`/university/${item.id}`} className="mypage-card-link">보기</Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mypage-empty">
            <p>아직 작성한 후기가 없습니다.</p>
            <button type="button" className="mypage-empty-cta btn-primary">후기 작성하기</button>
          </div>
        )}
        {MOCK_MY_REVIEWS.length > 0 && (
          <div className="mypage-section-footer">
            <button type="button" className="mypage-btn-primary">새 후기 작성</button>
          </div>
        )}
      </section>
    </div>
  )
}
