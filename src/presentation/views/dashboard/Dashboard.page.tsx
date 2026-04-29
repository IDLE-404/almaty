import { useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import type { UserEntity } from "@/domain/entities/user/UserEntity";
import { Card } from "@/shared/ui/Card";

const moduleCards = [
  { id: "vision",   icon: "👁️",  title: "Вижу",    desc: "Описание изображений и OCR",    path: "/modules/vision",   gradient: "from-violet-500 to-purple-600", bg: "bg-violet-50",  border: "border-violet-200", text: "text-violet-700" },
  { id: "hearing",  icon: "👂",  title: "Слышу",   desc: "Субтитры и жестовый перевод",   path: "/modules/hearing",  gradient: "from-teal-500 to-cyan-600",    bg: "bg-teal-50",    border: "border-teal-200",   text: "text-teal-700"   },
  { id: "learning", icon: "📚",  title: "Учусь",   desc: "Адаптация текстов и фокус",     path: "/modules/learning", gradient: "from-amber-500 to-orange-500", bg: "bg-amber-50",   border: "border-amber-200",  text: "text-amber-700"  },
  { id: "speech",   icon: "🗣️", title: "Говорю",  desc: "AAC-доска и синтез голоса",     path: "/modules/speech",   gradient: "from-rose-500 to-pink-600",    bg: "bg-rose-50",    border: "border-rose-200",   text: "text-rose-700"   },
  { id: "sign",     icon: "🤟",  title: "Жесты",   desc: "Жестовый язык → текст (AI)",   path: "/modules/sign",     gradient: "from-indigo-500 to-violet-600", bg: "bg-indigo-50", border: "border-indigo-200", text: "text-indigo-700" },
];

const quickActions = [
  { icon: "💬", label: "Сообщество", path: "/community" },
  { icon: "📖", label: "Материалы", path: "/content" },
  { icon: "⚙️", label: "Доступность", path: "/profile/accessibility" },
  { icon: "👤", label: "Профиль", path: "/profile" },
];

const recentActivity = [
  { text: "AI описал изображение", time: "5 мин назад", icon: "👁️" },
  { text: "Сгенерированы субтитры", time: "20 мин назад", icon: "👂" },
  { text: "Текст упрощён AI", time: "1 час назад", icon: "📚" },
];

const Dashboard = () => {
  const navigate = useNavigate();
  const { data: user } = useQuery<UserEntity | null>({ queryKey: ["currentUser"] });

  const activeModules = moduleCards.filter((m) =>
    user?.modules?.includes(m.id as "vision" | "hearing" | "learning" | "speech")
  );
  const displayModules = activeModules.length > 0 ? activeModules : moduleCards;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Доброе утро" : hour < 18 ? "Добрый день" : "Добрый вечер";

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-violet-600 to-teal-500 rounded-2xl p-5 sm:p-7 text-white mb-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <p className="text-white/70 text-sm font-medium">{greeting}!</p>
            <h1 className="text-2xl sm:text-3xl font-black mt-0.5">
              {user?.username ?? "Пользователь"} 👋
            </h1>
            <p className="text-white/80 text-sm mt-1">
              {activeModules.length > 0
                ? `Активных модулей: ${activeModules.length}`
                : "Настройте модули доступности"}
            </p>
          </div>
          <button
            onClick={() => navigate("/profile/accessibility")}
            className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-medium transition-colors cursor-pointer whitespace-nowrap flex-shrink-0"
          >
            ⚙️ Настройки
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Modules */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Мои модули</h2>
            {activeModules.length === 0 && (
              <button onClick={() => navigate("/onboarding")} className="text-sm text-violet-600 hover:underline cursor-pointer">
                Настроить
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {displayModules.map((m) => (
              <button
                key={m.id}
                onClick={() => navigate(m.path)}
                className={`text-left p-4 sm:p-5 rounded-2xl border ${m.border} ${m.bg} hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer`}
              >
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${m.gradient} flex items-center justify-center text-xl mb-3 shadow-sm`}>
                  {m.icon}
                </div>
                <div className="font-bold text-gray-900">«{m.title}»</div>
                <div className="text-xs text-gray-500 mt-0.5">{m.desc}</div>
                <div className={`mt-2 text-xs font-semibold ${m.text}`}>Открыть →</div>
              </button>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="flex flex-col gap-4">

          <Card>
            <h3 className="font-bold text-gray-900 mb-3 text-sm">Быстрые действия</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((a) => (
                <button
                  key={a.path}
                  onClick={() => navigate(a.path)}
                  className="flex flex-col items-center gap-1.5 p-3 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="text-2xl">{a.icon}</span>
                  <span className="text-xs text-gray-600 font-medium text-center leading-tight">{a.label}</span>
                </button>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="font-bold text-gray-900 mb-3 text-sm">Последние действия</h3>
            <div className="space-y-2.5">
              {recentActivity.map((a, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
                    {a.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-gray-700 truncate">{a.text}</div>
                    <div className="text-xs text-gray-400">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <button
            onClick={() => navigate("/community")}
            className="p-4 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white text-left hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <div className="text-2xl mb-2">💬</div>
            <div className="font-bold text-sm">Сообщество</div>
            <div className="text-xs text-white/80 mt-0.5">Волонтёры онлайн</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
