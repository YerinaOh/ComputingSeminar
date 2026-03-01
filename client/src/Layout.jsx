import { Outlet, Link, NavLink } from 'react-router-dom'
import './Layout.css'

export default function Layout() {
  return (
    <div className="layout">
      <header className="layout-header">
        <Link to="/" className="layout-title">연세대 교환학생 후기 분석</Link>
        <nav className="layout-nav">
          <NavLink to="/" end>랜딩</NavLink>
          <NavLink to="/search">검색결과</NavLink>
          <NavLink to="/university/1">대학상세</NavLink>
          <NavLink to="/mypage">마이페이지</NavLink>
        </nav>
      </header>
      <main className="layout-main">
        <Outlet />
      </main>
    </div>
  )
}
