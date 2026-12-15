// src/app/layout.js
import './globals.css';
export const metadata = {
  title: 'StayManager | Property management',
  description: 'Manage guest reservations, property performance, and your team in one place.',
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
