import { Bell, LogOut, UserCircle, Menu } from "lucide-react";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

interface INavbarProps {
  onMenuClick: () => void;
}

const Navbar = ({ onMenuClick }: INavbarProps) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Open menu"
        >
          <Menu size={24} />
        </button>

        <div>
          <h1 className="text-base font-bold text-slate-800 sm:text-xl">
            Library Management
          </h1>

          <p className="hidden text-sm text-slate-500 sm:block">
            Admin Dashboard
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <button
          type="button"
          className="text-slate-500 hover:text-blue-600"
          aria-label="Notifications"
        >
          <Bell size={21} />
        </button>

        <div className="hidden items-center gap-2 sm:flex">
          <UserCircle size={30} className="text-blue-600" />

          <div>
            <p className="text-sm font-semibold text-slate-700">Admin</p>

            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border border-red-200 px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 sm:px-3"
        >
          <LogOut size={17} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
