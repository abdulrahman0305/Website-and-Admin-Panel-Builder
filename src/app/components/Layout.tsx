import { Outlet, Link } from "react-router";
import { Button } from "./ui/button";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            VoiGu
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="hover:text-blue-600 transition-colors">
              Home
            </Link>
            <Link to="/#features" className="hover:text-blue-600 transition-colors">
              Features
            </Link>
            <Link to="/#about" className="hover:text-blue-600 transition-colors">
              About
            </Link>
            <Link to="/admin">
              <Button variant="outline" size="sm">
                Admin Panel
              </Button>
            </Link>
          </nav>
        </div>
      </header>
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <footer className="border-t bg-gray-50 py-8">
        <div className="container mx-auto px-4 text-center text-gray-600">
          <p>&copy; 2026 VoiGu. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}