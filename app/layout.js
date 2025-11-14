import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Fake Store App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-black min-h-screen">
        {/* 🌟 Navigation bar */}
        <nav className="bg-white shadow-md p-4 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-blue-600">
            🛍️ FakeStore
          </Link>
          <div className="flex gap-6 text-black ">
            <Link href="/" className="hover:text-purple-600 transition">
              Home
            </Link>
            <Link
              href="/favorites"
              className="hover:text-purple-600 transition"
            >
              Favorites
            </Link>
          </div>
        </nav>

        {/* Main content */}
        <main className="max-w-6xl mx-auto py-6 px-4 text-black grid grid-cols-3">
          {children}
        </main>

        {/* Footer */}
        <footer className="text-center text-sm text-gray-500 mt-10 mb-4">
          FakeStore Practice App
        </footer>
      </body>
    </html>
  );
}
