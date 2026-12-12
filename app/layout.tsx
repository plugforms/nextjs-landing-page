import './globals.css';

export const metadata = {
  title: 'LaunchPad AI — join the waitlist',
  description:
    'Next.js landing-page starter wired to PlugForms, a free drop-in lead-form backend. Deploy and capture leads instantly.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
