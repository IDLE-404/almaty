import { useState } from "react";
import { Card } from "@/shared/ui/Card";

const articles = [
  { id: 1, title: "Как использовать экранный диктор на Windows", category: "Вижу", readTime: "4 мин", icon: "👁️", tags: ["технологии", "windows"], excerpt: "Пошаговое руководство по настройке встроенного экранного диктора для слабовидящих пользователей." },
  { id: 2, title: "Жестовый язык: базовые фразы для начинающих", category: "Слышу", readTime: "7 мин", icon: "👂", tags: ["жесты", "обучение"], excerpt: "Изучите 20 самых важных жестов, которые помогут в повседневном общении." },
  { id: 3, title: "Техники концентрации при СДВГ", category: "Учусь", readTime: "5 мин", icon: "📚", tags: ["сдвг", "фокус"], excerpt: "Научно обоснованные методы для улучшения концентрации и управления вниманием." },
  { id: 4, title: "AAC-коммуникация: с чего начать?", category: "Говорю", readTime: "6 мин", icon: "🗣️", tags: ["ааc", "общение"], excerpt: "Введение в альтернативную и дополнительную коммуникацию для людей с нарушениями речи." },
  { id: 5, title: "Шрифты для людей с дислексией", category: "Учусь", readTime: "3 мин", icon: "📚", tags: ["дислексия", "шрифты"], excerpt: "Обзор лучших шрифтов, разработанных специально для облегчения чтения при дислексии." },
  { id: 6, title: "Субтитры в Zoom, Teams и Google Meet", category: "Слышу", readTime: "4 мин", icon: "👂", tags: ["субтитры", "видеозвонки"], excerpt: "Как включить автоматические субтитры в популярных платформах для видеоконференций." },
];

const categories = ["Все", "Вижу", "Слышу", "Учусь", "Говорю"];

const categoryColors: Record<string, string> = {
  "Вижу": "bg-violet-100 text-violet-700",
  "Слышу": "bg-teal-100 text-teal-700",
  "Учусь": "bg-amber-100 text-amber-700",
  "Говорю": "bg-rose-100 text-rose-700",
};

const Content = () => {
  const [activeCategory, setActiveCategory] = useState("Все");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const filtered = articles.filter((a) => {
    const matchCategory = activeCategory === "Все" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const selected = articles.find((a) => a.id === selectedId);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ru-RU";
    window.speechSynthesis.speak(utt);
  };

  if (selected) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <button onClick={() => setSelectedId(null)} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 cursor-pointer">
          ← Назад к материалам
        </button>
        <div className="flex items-start gap-4 mb-6">
          <div className="text-4xl">{selected.icon}</div>
          <div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[selected.category]}`}>{selected.category}</span>
            <h1 className="text-2xl font-black text-gray-900 mt-2">{selected.title}</h1>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-sm text-gray-400">⏱ {selected.readTime}</span>
              <button onClick={() => speak(selected.title + ". " + selected.excerpt)} className="text-sm text-violet-600 hover:underline cursor-pointer flex items-center gap-1">
                🔊 Читать вслух
              </button>
            </div>
          </div>
        </div>
        <Card>
          <p className="text-gray-700 leading-relaxed">{selected.excerpt}</p>
          <p className="text-gray-600 leading-relaxed mt-4">
            Это демонстрационный контент платформы IncluHub. В полной версии здесь будет полный текст статьи с иллюстрациями, аудиоверсией и возможностью AI-упрощения.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            {selected.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-500 text-xs rounded-full">#{tag}</span>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">Материалы</h1>
        <p className="text-gray-500">Статьи, руководства и советы по доступности</p>
      </div>

      {/* Search & filter */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск материалов..."
          className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
        />
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${activeCategory === cat ? "bg-violet-600 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-violet-300"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((article) => (
          <button
            key={article.id}
            onClick={() => setSelectedId(article.id)}
            className="text-left bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[article.category]}`}>{article.category}</span>
              <span className="text-xs text-gray-400">⏱ {article.readTime}</span>
            </div>
            <div className="text-2xl mb-3">{article.icon}</div>
            <h3 className="font-bold text-gray-900 mb-2 leading-tight">{article.title}</h3>
            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{article.excerpt}</p>
            <div className="flex flex-wrap gap-1 mt-3">
              {article.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-full">#{tag}</span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-300">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-gray-400">Ничего не найдено</p>
        </div>
      )}
    </div>
  );
};

export default Content;
