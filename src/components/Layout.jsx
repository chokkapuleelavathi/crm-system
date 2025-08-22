import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 text-white">
      <nav className="flex justify-center gap-6 p-4 bg-black bg-opacity-30 shadow-lg">
        <Link className="hover:text-yellow-300 font-semibold text-lg" to="/dashboard">Dashboard</Link>
        <Link className="hover:text-yellow-300 font-semibold text-lg" to="/customers">Customers</Link>
        <Link className="hover:text-yellow-300 font-semibold text-lg" to="/leads">Leads</Link>
      </nav>

      <main className="flex-grow flex justify-center">
        <div className="w-full max-w-6xl p-6">
          <Outlet />
        </div>
      </main>

      <footer className="text-center p-4 bg-black bg-opacity-30">
        <p>© 2025 CRM App. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default Layout;
