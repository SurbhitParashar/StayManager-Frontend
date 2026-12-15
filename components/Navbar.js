'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/components/AuthProvider';
import Icon from '@/components/ui/Icon';

export default function Navbar() {
  const pathname = usePathname();
  const { user, can, logout } = useAuth();
  const items = [
    ...(can('data.write') ? [{ name: 'Reservations', path: '/dashboard', icon: 'calendar' }] : []),
    { name: 'History', path: '/history', icon: 'history' },
    { name: 'Reports', path: '/reports', icon: 'chart' },
    ...(can('users.manage') ? [{ name: 'Users', path: '/users', icon: 'users' }] : []),
  ];
  const initials = (user.name || user.email || 'U').split(/[\s@._-]+/).filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href={can('data.write') ? '/dashboard' : '/history'} className="brand" aria-label="StayManager home">
          <span className="brand-mark"><Icon name="building" size={23} /></span>
          <span className="brand-copy"><strong>StayManager<span>.</span></strong><small>PROPERTY MANAGEMENT</small></span>
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {items.map(item => {
            const active = pathname === item.path || (item.path === '/history' && pathname.startsWith('/reservations/'));
            return (
              <Link key={item.path} href={item.path} className={`nav-link${active ? ' is-active' : ''}`} aria-current={active ? 'page' : undefined}>
                <Icon name={item.icon} size={17} /><span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="header-account">
          <span className="user-avatar" aria-hidden="true">{initials}</span>
          <div className="account-copy"><span className="account-email" title={user.email}>{user.email}</span><span className="account-role">{user.role}</span></div>
          <button type="button" className="sign-out" onClick={logout} aria-label="Sign out" title="Sign out"><Icon name="logout" size={18} /></button>
        </div>
      </div>
    </header>
  );
}
