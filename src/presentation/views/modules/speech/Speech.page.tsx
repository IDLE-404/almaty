import { useState } from "react";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const aacCategories = [
  {
    name: "Базовые",
    symbols: [
      { icon: "✅", label: "Да" },
      { icon: "❌", label: "Нет" },
      { icon: "🙏", label: "Пожалуйста" },
      { icon: "💙", label: "Спасибо" },
      { icon: "❓", label: "Не знаю" },
      { icon: "⏸️", label: "Стоп" },
    ],
  },
  {
    name: "Чувства",
    symbols: [
      { icon: "😊", label: "Рад" },
      { icon: "😢", label: "Грустно" },
      { icon: "😡", label: "Злюсь" },
      { icon: "😨", label: "Страшно" },
      { icon: "😴", label: "Устал" },
      { icon: "🤒", label: "Болею" },
    ],
  },
  {
    name: "Действия",
    symbols: [
      { icon: "🍽️", label: "Есть" },
      { icon: "💧", label: "Пить" },
      { icon: "🚽", label: "Туалет" },
      { icon: "🛌", label: "Спать" },
      { icon: "🏃", label: "Идти" },
      { icon: "🆘", label: "Помощь" },
    ],
  },
  {
    name: "Место",
    symbols: [
      { icon: "🏠", label: "Дом" },
      { icon: "🏫", label: "Школа" },
      { icon: "🏥", label: "Больница" },
      { icon: "🛒", label: "Магазин" },
      { icon: "🌳", label: "Улица" },
      { icon: "🚗", label: "Машина" },
    ],
  },
];

const suggestions = ["Хочу", "Мне нужно", "Можно", "Я", "Где", "Когда", "Спасибо", "Пожалуйста"];

const Speech = () => {
  const [phrase, setPhrase] = useState("");
  const [activeCategory, setActiveCategory] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [customText, setCustomText] = useState("");

  const addWord = (label: string) => setPhrase((p) => p ? `${p} ${label}` : label);

  const speak = (text: string) => {
    if (!text.trim()) return;
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ru-RU";
    utt.rate = 0.85;
    utt.onstart = () => setSpeaking(true);
    utt.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
          🗣️
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Модуль «Говорю»</h1>
          <p className="text-gray-500 text-sm">AAC-доска символов и синтез голоса</p>
        </div>
      </div>

      {/* Phrase builder */}
      <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 mb-5">
        <label className="block text-xs font-semibold text-rose-700 mb-2">Составленная фраза</label>
        <div className="flex gap-2 items-start">
          <div className={`flex-1 min-h-14 px-3 py-2.5 bg-white rounded-xl border-2 text-gray-800 font-medium leading-relaxed text-sm ${phrase ? "border-rose-300" : "border-gray-200"}`}>
            {phrase || <span className="text-gray-300 font-normal">Нажмите на символы...</span>}
          </div>
          <div className="flex flex-col gap-1.5 flex-shrink-0">
            <button
              onClick={() => speak(phrase)}
              disabled={!phrase || speaking}
              className={`w-10 h-10 rounded-xl font-medium text-sm transition-all cursor-pointer flex items-center justify-center ${
                phrase ? "bg-rose-600 text-white hover:bg-rose-700 shadow" : "bg-gray-200 text-gray-400 cursor-not-allowed"
              } ${speaking ? "animate-pulse" : ""}`}
            >
              🔊
            </button>
            <button
              onClick={() => setPhrase((p) => p.split(" ").slice(0, -1).join(" "))}
              disabled={!phrase}
              className="w-10 h-10 rounded-xl text-sm border border-gray-200 text-gray-500 hover:bg-gray-50 cursor-pointer disabled:opacity-40 flex items-center justify-center"
            >
              ⌫
            </button>
            <button
              onClick={() => setPhrase("")}
              disabled={!phrase}
              className="w-10 h-10 rounded-xl text-sm border border-gray-200 text-gray-500 hover:bg-gray-50 cursor-pointer disabled:opacity-40 flex items-center justify-center"
            >
              🗑
            </button>
          </div>
        </div>

        {/* Word suggestions */}
        <div className="flex gap-1.5 flex-wrap mt-3">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => addWord(s)}
              className="px-3 py-1.5 bg-white border border-rose-200 text-rose-600 text-xs rounded-lg hover:bg-rose-50 cursor-pointer font-medium"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 mb-3 overflow-x-auto pb-1">
        {aacCategories.map((cat, i) => (
          <button
            key={cat.name}
            onClick={() => setActiveCategory(i)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all cursor-pointer flex-shrink-0 ${
              activeCategory === i
                ? "bg-rose-600 text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-rose-300"
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* AAC Grid */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-6">
        {aacCategories[activeCategory].symbols.map((sym) => (
          <button
            key={sym.label}
            onClick={() => addWord(sym.label)}
            className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-2xl border-2 border-gray-100 hover:border-rose-300 hover:bg-rose-50 transition-all hover:shadow-md cursor-pointer active:scale-95"
          >
            <span className="text-3xl">{sym.icon}</span>
            <span className="text-xs font-semibold text-gray-700 text-center leading-tight">{sym.label}</span>
          </button>
        ))}
      </div>

      {/* Custom TTS */}
      <Card>
        <h3 className="font-bold text-gray-900 mb-3 text-sm">Синтез произвольного текста</h3>
        <div className="flex gap-2">
          <input
            value={customText}
            onChange={(e) => setCustomText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && speak(customText)}
            placeholder="Введите текст для озвучки..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <Button
            className="bg-rose-600 hover:bg-rose-700 text-white flex-shrink-0"
            onClick={() => speak(customText)}
            disabled={!customText.trim() || speaking}
          >
            🔊
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default Speech;
