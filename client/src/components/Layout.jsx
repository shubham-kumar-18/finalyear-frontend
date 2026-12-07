import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Activity, BarChart3, BookOpen, ChevronDown, ClipboardList, GraduationCap, LayoutDashboard, LogOut, Menu, Mic2, Trophy, UserRound, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/tests', label: 'Mock tests', icon: ClipboardList },
  { to: '/placements', label: 'Placement insights', icon: BarChart3 },
  { to: '/interview', label: 'AI interview', icon: Mic2, badge: 'SOON' },
  { to: '/leaderboard', label: 'Leaderboard', icon: Trophy },
];
const titleFor = (path) => links.find((item) => item.to !== '/' && path.startsWith(item.to))?.label || (path === '/profile' ? 'My profile' : 'Overview');

export default function Layout() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return <div className="app-shell">
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><GraduationCap size={20}/></div><span>prep<span className="brand-accent">portal</span></span></div>
      <div className="sidebar-label">WORKSPACE</div>
      <nav className="side-nav">{links.map(({ to, label, icon: Icon, end, badge }) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} onClick={() => setOpen(false)}><Icon size={18}/><span>{label}</span>{badge && <span className="nav-badge">{badge}</span>}</NavLink>)}</nav>
      <div className="sidebar-spacer"/>
      <div className="sidebar-tip"><div className="tip-icon"><Activity size={17}/></div><strong>Small steps, big offers.</strong><p>Keep your streak going. Consistency is your competitive edge.</p><div className="tip-foot"><span>WEEKLY GOAL</span><span>2 / 4 tests</span></div><div className="goal-track"><span/></div></div>
      <NavLink className={({ isActive }) => `nav-link profile-nav ${isActive ? 'active' : ''}`} to="/profile" onClick={() => setOpen(false)}><UserRound size={18}/><span>My profile</span></NavLink>
      <button className="nav-link logout-link" onClick={logout}><LogOut size={18}/><span>Sign out</span></button>
      <div className="sidebar-version">PREPPORTAL · 2025</div>
    </aside>
    {open && <button className="mobile-overlay" aria-label="Close menu" onClick={() => setOpen(false)}/>}
    <main className="main-content">
      <header className="topbar"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setOpen(true)}><Menu size={19}/></button><div className="breadcrumb"><span>Workspace</span><span className="crumb-slash">/</span><strong>{titleFor(location.pathname)}</strong></div><div className="topbar-right"><div className="streak-chip"><span>✦</span> Keep your momentum</div><NavLink to="/profile" className="user-chip"><div className="avatar">{user?.name?.charAt(0)?.toUpperCase()}</div><span className="user-name">{user?.name}</span><ChevronDown size={14}/></NavLink></div></header>
      <div className="route-content"><Outlet/></div>
      <footer className="app-footer"><span>© 2025 PrepPortal</span><span>Built for the next big thing <span className="footer-star">✳</span></span></footer>
    </main>
  </div>;
}
