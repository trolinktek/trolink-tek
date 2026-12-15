export const metadata = {
  icons: {
    icon: [
      { url: '/favicon.ico?v=brand-20261215', sizes: '16x16 32x32 48x48 64x64 128x128 256x256' },
      { url: '/assets/trolinktek-favicon.png?v=brand-20261215', type: 'image/png', sizes: '256x256' }
    ]
  },
  title: 'TrolinkTek | Wireless CarPlay & Connected-Car OEM/ODM',
  description: 'TrolinkTek supplies wireless CarPlay adapters, AI boxes and smart car screens for global B2B and OEM/ODM programs.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
