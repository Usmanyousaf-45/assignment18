import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "SimpleSite",
  description: "A small, modern and colorful website",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-blue-50 via-pink-50 to-yellow-50 font-sans">
        <header className="bg-white/90 backdrop-blur-sm sticky top-0 z-20 shadow-sm">
          <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
            <div className="text-2xl font-bold text-purple-700">✨ SimpleSite</div>
            <nav className="flex gap-6">
              <Link href="/" className="text-gray-700 hover:text-purple-600">Home</Link>
              <Link href="/about" className="text-gray-700 hover:text-purple-600">About</Link>
              <Link href="/contact" className="text-gray-700 hover:text-purple-600">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-6">{children}</main>

        <footer className="mt-12 py-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} SimpleSite — Built with ❤️
        </footer>
      </body>
    </html>
  );
}
