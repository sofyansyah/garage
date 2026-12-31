import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import { GarageProvider } from '../context/GarageContext';
import Navbar from '../components/Navbar';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-space-grotesk',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains-mono',
});

export const metadata = {
  title: 'GARASI.',
  description: 'Katalog dan cerita modifikasi motor custom.',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <GarageProvider>
          <Navbar />
          <main className="mx-auto mt-5 mb-12 max-w-[1040px] px-3.5 sm:mt-8 sm:mb-16 sm:px-4.5">
            {children}
          </main>
        </GarageProvider>
      </body>
    </html>
  );
}
