import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'User Provisioning System',
  description: 'Enterprise user provisioning and access management',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-900 text-white px-6 py-3 flex items-center gap-4 shadow-md">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-400 rounded flex items-center justify-center font-bold text-sm">UP</div>
            <div>
              <div className="font-semibold text-sm leading-tight">User Provisioning System</div>
              <div className="text-xs text-blue-200 leading-tight">Enterprise Access Management</div>
            </div>
          </div>
          <nav className="ml-auto flex gap-6 text-sm">
            <a href="/" className="text-blue-200 hover:text-white transition-colors">Home</a>
            <a href="/requests" className="text-blue-200 hover:text-white transition-colors">Requests</a>
          </nav>
        </header>
        <main className="min-h-screen">{children}</main>
        <footer className="bg-gray-200 border-t border-gray-300 text-center text-xs text-gray-500 py-3 mt-8">
          User Provisioning System &mdash; Enterprise Access Management
        </footer>
      </body>
    </html>
  );
}
