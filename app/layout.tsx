
// @ts-ignore Next.js processes global CSS side-effect imports.
import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import WhatsAppButton from '@/components/WhatsAppButton';
import { GoogleTagManager } from '@next/third-parties/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'IPSEG - Conectados à sua segurança',
  description:
    'Soluções inteligentes em segurança eletrônica para sua casa ou empresa.',
  keywords:
    'segurança eletrônica, câmeras de segurança, cerca elétrica, automação residencial',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth dark">
      <body className={`${inter.className} bg-background text-foreground`}>
        <GoogleTagManager gtmId="GTM-MRZNJTWD" />

        {children}

        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
