import { useState } from "react";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const sampleText = `Искусственный интеллект (ИИ) — это область информатики, которая занимается созданием систем, способных выполнять задачи, требующие человеческого интеллекта. К таким задачам относятся: распознавание речи, принятие решений, перевод между языками и восприятие визуальной информации. Современные системы ИИ используют методы машинного обучения, при которых алгоритм улучшает свою производительность на основе опыта.`;

const simplifiedVersions: Record<number, string> = {
  1: "ИИ — это умные компьютерные программы. Они умеют слышать, видеть и принимать решения. ИИ учится сам, без подсказок.",
  2: "Искусственный интеллект — это умные программы. Они распознают речь и изображения. ИИ улучшается когда работает — это машинное обучение.",
  3: "Искусственный интеллект помогает компьютерам выполнять сложные задачи: понимать речь, переводить тексты. Алгоритмы ИИ обучаются на данных и улучшаются с опытом.",
};

const materials = [
  { id: 1, title: "Что такое ИИ?", category: "Технологии", time: "3 мин", icon: "🤖" },
  { id: 2, title: "Как работает мозг?", category: "Наука", time: "5 мин", icon: "🧠" },
  { id: 3, title: "Основы общения", category: "Навыки", time: "4 мин", icon: "💬" },
  { id: 4, title: "Управление эмоциями", category: "Психология", time: "6 мин", icon: "😊" },
];

const Learning = () => {
  const [tab, setTab] = useState<"simplify" | "materials" | "focus">("simplify");
  const [inputText, setInputText] = useState(sampleText);
  const [level, setLevel] = useState(2);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<number | null>(null);

  const simplify = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setResult(simplifiedVersions[level]);
    setLoading(false);
  };

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ru-RU";
    utt.rate = 0.9;
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className={`max-w-4xl mx-auto px-4 py-6 transition-colors ${focusMode ? "bg-amber-50 min-h-screen" : ""}`}>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-xl shadow-md flex-shrink-0">
            📚
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900">Модуль «Учусь»</h1>
            <p className="text-gray-500 text-sm">Упрощение текстов, аудио и фокус-режим</p>
          </div>
        </div>
        <button
          onClick={() => setFocusMode((f) => !f)}
          className={`px-3 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer flex-shrink-0 ${
            focusMode ? "bg-amber-500 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-amber-400"
          }`}
        >
          🎯 {focusMode ? "Вкл" : "Фокус"}
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {(["simplify", "materials", "focus"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${
              tab === t ? "bg-amber-500 text-white shadow-md" : "bg-white border border-gray-200 text-gray-600 hover:border-amber-400"
            }`}
          >
            {t === "simplify" ? "✍️ Упрощение" : t === "materials" ? "📖 Материалы" : "🎯 Фокус-режим"}
          </button>
        ))}
      </div>

      {tab === "simplify" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Исходный текст</label>
              <textarea
                className="w-full h-44 px-3 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-amber-400"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Вставьте сложный текст..."
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Уровень упрощения: <span className="text-amber-600">
                  {level === 1 ? "Максимальный" : level === 2 ? "Средний" : "Лёгкий"}
                </span>
              </label>
              <input
                type="range" min={1} max={3} value={level}
                onChange={(e) => setLevel(Number(e.target.value))}
                className="w-full accent-amber-500"
              />
            </div>
            <button
              onClick={simplify}
              disabled={loading || !inputText.trim()}
              className="w-full py-3 px-5 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Упрощаю..." : "✨ Упростить текст"}
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {loading ? (
              <Card className="flex-1 min-h-[200px] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
                  <p className="text-gray-500 text-sm">AI упрощает...</p>
                </div>
              </Card>
            ) : result ? (
              <Card className="flex-1 bg-amber-50 border-amber-200">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-amber-800">Упрощённый текст</span>
                  <button
                    onClick={() => speak(result)}
                    className="text-xs bg-amber-500 text-white px-3 py-1 rounded-lg hover:bg-amber-600 cursor-pointer"
                  >
                    🔊 Читать
                  </button>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm">{result}</p>
              </Card>
            ) : (
              <Card className="flex-1 min-h-[200px] flex items-center justify-center">
                <div className="text-center text-gray-300">
                  <div className="text-4xl mb-2">✨</div>
                  <p className="text-sm text-gray-400">Здесь появится упрощённый текст</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      )}

      {tab === "materials" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {materials.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMaterial(selectedMaterial === m.id ? null : m.id)}
              className={`text-left p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                selectedMaterial === m.id ? "border-amber-400 bg-amber-50" : "border-gray-200 bg-white hover:border-amber-300"
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 bg-amber-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {m.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-gray-900 text-sm">{m.title}</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{m.category}</span>
                    <span className="text-xs text-gray-400">⏱ {m.time}</span>
                  </div>
                  {selectedMaterial === m.id && (
                    <div className="mt-3 flex gap-2">
                      <button className="text-xs bg-amber-500 text-white px-3 py-1 rounded-lg hover:bg-amber-600 cursor-pointer">Читать</button>
                      <button
                        onClick={(e) => { e.stopPropagation(); speak(m.title); }}
                        className="text-xs border border-amber-400 text-amber-600 px-3 py-1 rounded-lg hover:bg-amber-50 cursor-pointer"
                      >
                        🔊 Аудио
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "focus" && (
        <div className="max-w-lg mx-auto">
          <Card className={focusMode ? "border-amber-300 shadow-lg" : ""}>
            <div className="text-center mb-5">
              <div className="text-5xl mb-3">🎯</div>
              <h2 className="text-xl font-black text-gray-900">Фокус-режим</h2>
              <p className="text-gray-500 text-sm mt-1">Убирает отвлекающие элементы</p>
            </div>
            <div className="space-y-2">
              {["Убрать навигацию", "Увеличить текст", "Тихий фон", "Таймер Помодоро", "Подсветка строки"].map((f) => (
                <div key={f} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-700">{f}</span>
                  <div
                    className={`w-10 h-5 rounded-full transition-colors ${focusMode ? "bg-amber-500" : "bg-gray-300"} relative cursor-pointer flex-shrink-0`}
                    onClick={() => setFocusMode((v) => !v)}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all shadow ${focusMode ? "left-5" : "left-0.5"}`} />
                  </div>
                </div>
              ))}
            </div>
            <Button
              fullWidth
              className="mt-5"
              onClick={() => setFocusMode((f) => !f)}
            >
              {focusMode ? "Выключить фокус" : "Включить фокус"}
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
};

export default Learning;
