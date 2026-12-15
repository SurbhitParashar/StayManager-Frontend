import Navbar from '@/components/Navbar';
import AuthProvider from '@/components/AuthProvider';

export default function AppLayout({ children }) {
  return (
    <AuthProvider>
      <div className="app-shell">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" className="app-content">{children}</main>
        <footer className="app-footer"><span>StayManager</span><span>A little more organized. A better stay.</span></footer>
      </div>
    </AuthProvider>
  );
}
