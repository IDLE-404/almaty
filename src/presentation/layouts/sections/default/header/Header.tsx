import { useState } from "react";
import { useNavigate, useLocation } from "react-router";
import { AuthRepositoryApi } from "@/data/repositories/auth/AuthRepositoryApi";
import { queryClient } from "@/core/utils/queryClient/queryClient";
import { useQuery } from "@tanstack/react-query";
import type { UserEntity } from "@/domain/entities/user/UserEntity";

const authRepo = new AuthRepositoryApi();

const navLinks = [
  { label: "Главная",  path: "/dashboard" },
  { label: "Модули",   path: "/modules/vision" },
  { label: "🤟 Жесты", path: "/modules/sign" },
  { label: "Чат",      path: "/community" },
  { label: "Статьи",   path: "/content" },
];

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: user } = useQuery<UserEntity | null>({ queryKey: ["currentUser"] });
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await authRepo.logout();
    queryClient.setQueryData(["currentUser"], null);
    setMenuOpen(false);
    navigate("/login");
  };

  const isPublicPage = ["/", "/login", "/register", "/onboarding"].includes(location.pathname);

  return (
    <header className="w-full bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">

        {/* Logo */}
        <button
          onClick={() => { navigate(user ? "/dashboard" : "/"); setMenuOpen(false); }}
          className="flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-black">IH</span>
          </div>
          <span className="text-lg font-black bg-gradient-to-r from-violet-600 to-teal-500 bg-clip-text text-transparent hidden xs:block">
            IncluHub
          </span>
        </button>

        {/* Desktop nav */}
        {user && !isPublicPage && (
          <nav className="hidden md:flex items-center gap-1 flex-1 justify-center">
            {navLinks.map((link) => (
              <button
                key={link.path}
                onClick={() => navigate(link.path)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  location.pathname.startsWith(link.path)
                    ? "bg-violet-100 text-violet-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>
        )}

        {/* Right side */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {user ? (
            <>
              <button
                onClick={() => { navigate("/profile"); setMenuOpen(false); }}
                className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-violet-400 to-teal-400 flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="text-sm font-medium text-gray-700 hidden sm:block truncate max-w-[100px]">
                  {user.username}
                </span>
              </button>

              {/* Mobile hamburger */}
              {!isPublicPage && (
                <button
                  onClick={() => setMenuOpen((v) => !v)}
                  className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
                >
                  {menuOpen ? "✕" : "☰"}
                </button>
              )}

              <button
                onClick={handleLogout}
                className="hidden sm:block px-3 py-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/login")}
                className="px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-violet-600 transition-colors cursor-pointer"
              >
                Войти
              </button>
              <button
                onClick={() => navigate("/register")}
                className="px-3 py-1.5 text-sm font-medium bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition-colors cursor-pointer"
              >
                Регистрация
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {menuOpen && user && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <button
              key={link.path}
              onClick={() => { navigate(link.path); setMenuOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                location.pathname.startsWith(link.path)
                  ? "bg-violet-100 text-violet-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </button>
          ))}
          <div className="h-px bg-gray-100 my-1" />
          <button
            onClick={handleLogout}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 cursor-pointer"
          >
            Выйти
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
