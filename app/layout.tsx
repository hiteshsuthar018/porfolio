import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hitesh Suthar | Full Stack Developer',
  description: 'Full Stack Developer specializing in React, Next.js, Node.js, and cloud-native architectures. Building scalable web applications with modern technologies.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'JavaScript', 'TypeScript', 'Hitesh Suthar'],
  authors: [{ name: 'Hitesh Suthar' }],
  openGraph: {
    title: 'Hitesh Suthar | Full Stack Developer',
    description: 'Full Stack Developer specializing in React, Next.js, Node.js, and cloud-native architectures.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hitesh Suthar | Full Stack Developer',
    description: 'Full Stack Developer specializing in React, Next.js, Node.js, and cloud-native architectures.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="noise">
        {children}
      </body>
    </html>
  );
}
