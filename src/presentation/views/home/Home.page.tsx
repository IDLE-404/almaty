import { useNavigate } from "react-router";
import { Button } from "@/shared/ui/Button";

const modules = [
  { icon: "👁️", title: "Вижу", desc: "AI описывает изображения и читает текст голосом", color: "from-violet-500 to-purple-600" },
  { icon: "👂", title: "Слышу", desc: "Субтитры в реальном времени и жестовый перевод", color: "from-teal-500 to-cyan-600" },
  { icon: "📚", title: "Учусь", desc: "Упрощение текстов, аудио и фокус-режим", color: "from-amber-500 to-orange-500" },
  { icon: "🗣️", title: "Говорю", desc: "AAC-доска символов и синтез голоса", color: "from-rose-500 to-pink-600" },
];

const stats = [
  { value: "4 модуля", label: "для разных потребностей" },
  { value: "AI", label: "персонализация интерфейса" },
  { value: "1 платформа", label: "вместо пяти приложений" },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-hidden">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-700 via-violet-600 to-teal-500 text-white">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-5 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
            <span className="w-2 h-2 bg-teal-300 rounded-full animate-pulse flex-shrink-0" />
            Инклюзивная AI-платформа
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-5 leading-[1.1]">
            Технологии<br />
            <span className="text-teal-300">для каждого</span>
          </h1>
          <p className="text-base sm:text-xl text-white/80 max-w-xl mx-auto mb-8 leading-relaxed">
            IncluHub объединяет AI-инструменты для людей с нарушениями зрения, слуха, речи и когнитивными особенностями
          </p>
          <div className="flex flex-col xs:flex-row gap-3 justify-center">
            <Button size="lg" variant="ghost" onClick={() => navigate("/register")}>
              Начать бесплатно
            </Button>
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-3 text-base font-semibold text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              Войти →
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-5 py-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          {stats.map((s) => (
            <div key={s.value} className="py-4 sm:py-0">
              <div className="text-2xl sm:text-3xl font-black text-violet-600">{s.value}</div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Modules */}
      <section className="max-w-5xl mx-auto px-5 py-12 sm:py-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-black text-gray-900 mb-3">Модули доступности</h2>
          <p className="text-gray-500">Выберите нужные модули при регистрации</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {modules.map((m) => (
            <div
              key={m.title}
              className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-7 hover:shadow-lg transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${m.color} flex items-center justify-center text-2xl mb-4 flex-shrink-0`}>
                {m.icon}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">Модуль «{m.title}»</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-violet-600 to-teal-500 text-white">
        <div className="max-w-3xl mx-auto px-5 py-12 sm:py-16 text-center">
          <h2 className="text-2xl sm:text-4xl font-black mb-4">Готов начать?</h2>
          <p className="text-white/80 mb-7">Зарегистрируйся и настрой платформу под себя за 2 минуты</p>
          <Button size="lg" variant="ghost" onClick={() => navigate("/register")}>
            Создать аккаунт →
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
