import './globals.css';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'Al Rehman Education Academy, Kohla', template: '%s | Al Rehman Academy' },
  description: 'Digital skills and web development training in Kohla.',
  openGraph: { title: 'Al Rehman Education Academy, Kohla', description: 'Learn Today. Lead Tomorrow.', type: 'website' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body className={inter.className}>{children}</body></html>;
}
