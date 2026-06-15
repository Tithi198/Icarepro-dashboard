import 'bootstrap/dist/css/bootstrap.min.css';
import './globals.css';
import Providers from './providers';

export const metadata = {
  title: 'ICarePro Dashboard',
  description: 'Responsive hospital admin dashboard built with Next.js, React, Tailwind CSS and Bootstrap.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
