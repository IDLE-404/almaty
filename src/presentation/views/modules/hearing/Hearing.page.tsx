import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const mockSubtitles = [
  "Привет! Это демо субтитров в реальном времени.",
  "Модуль «Слышу» преобразует речь в текст.",
  "Вы можете использовать это для любых разговоров.",
  "Текст появляется по мере того, как вы говорите.",
  "IncluHub делает общение доступным для всех.",
];

const gestures = [
  { sign: "👋", meaning: "Привет / Здравствуйте", category: "Приветствия" },
  { sign: "🙏", meaning: "Спасибо / Пожалуйста", category: "Вежливость" },
  { sign: "✅", meaning: "Да / Согласен", category: "Согласие" },
  { sign: "❌", meaning: "Нет / Не согласен", category: "Несогласие" },
  { sign: "❓", meaning: "Вопрос / Не понимаю", category: "Вопросы" },
  { sign: "🆘", meaning: "Помощь / Нужна помощь", category: "Помощь" },
  { sign: "💙", meaning: "Всё хорошо / Ок", category: "Состояние" },
  { sign: "⏸️", meaning: "Подождите / Стоп", category: "Команды" },
];

const Hearing = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"subtitles" | "gestures">("subtitles");
  const [listening, setListening] = useState(false);
  const [subtitles, setSubtitles] = useState<string[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);

  type SpeechRec = {
    lang: string; continuous: boolean; interimResults: boolean;
    onresult: ((e: { results: { isFinal: boolean; [i: number]: { transcript: string } }[] }) => void) | null;
    start: () => void; stop: () => void;
  };
  const [recognition, setRecognition] = useState<SpeechRec | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [subtitles]);

  const startReal = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const SR = w.SpeechRecognition ?? w.webkitSpeechRecognition;
    if (!SR) return startMock();
    const rec: SpeechRec = new SR();
    rec.lang = "ru-RU";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e: { results: { isFinal: boolean; [i: number]: { transcript: string } }[] }) => {
      const last = e.results[e.results.length - 1];
      if (last.isFinal) setSubtitles((prev) => [...prev, last[0].transcript]);
    };
    rec.start();
    setRecognition(rec);
    setListening(true);
  };

  const startMock = () => {
    setListening(true);
    setCurrentIdx(0);
  };

  useEffect(() => {
    if (!listening || recognition) return;
    if (currentIdx >= mockSubtitles.length) { setListening(false); return; }
    const timer = setTimeout(() => {
      setSubtitles((prev) => [...prev, mockSubtitles[currentIdx]]);
      setCurrentIdx((i) => i + 1);
    }, 2000);
    return () => clearTimeout(timer);
  }, [listening, currentIdx, recognition]);

  const stop = () => {
    recognition?.stop();
    setRecognition(null);
    setListening(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
          👂
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Модуль «Слышу»</h1>
          <p className="text-gray-500 text-sm">Субтитры в реальном времени и жестовый словарь</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {(["subtitles", "gestures"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all cursor-pointer flex-shrink-0 ${
              tab === t ? "bg-teal-600 text-white shadow-md" : "bg-white border border-gray-200 text-gray-600 hover:border-teal-300"
            }`}
          >
            {t === "subtitles" ? "🎙️ Субтитры" : "🤟 Жесты"}
          </button>
        ))}
      </div>

      {tab === "subtitles" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-3">
            <Card>
              <h3 className="font-bold text-gray-900 mb-3 text-sm">Управление</h3>
              <div className="flex gap-2 flex-wrap">
                {!listening ? (
                  <Button variant="secondary" onClick={startReal}>🎙️ Начать запись</Button>
                ) : (
                  <Button variant="danger" onClick={stop}>⏹ Остановить</Button>
                )}
                <button
                  onClick={() => { setSubtitles([]); setCurrentIdx(0); }}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm cursor-pointer"
                >
                  🗑 Очистить
                </button>
              </div>
              {listening && (
                <div className="flex items-center gap-2 mt-3 text-teal-600 text-sm font-medium">
                  <span className="w-2 h-2 bg-teal-500 rounded-full animate-pulse flex-shrink-0" />
                  Слушаю...
                  {!recognition && <span className="text-gray-400 text-xs">(демо)</span>}
                </div>
              )}
            </Card>

            <Card className="bg-teal-50 border-teal-100">
              <p className="text-xs font-semibold text-teal-700 mb-2">💡 Как использовать</p>
              <ul className="space-y-1 text-xs text-teal-700">
                <li>• Нажмите «Начать запись»</li>
                <li>• Говорите чётко и не спеша</li>
                <li>• Субтитры появляются автоматически</li>
                <li>• Без STT в браузере — демо-режим</li>
              </ul>
            </Card>
          </div>

          {/* Subtitles display */}
          <div>
            <div
              ref={scrollRef}
              className="h-72 overflow-y-auto bg-gray-900 rounded-2xl p-4 flex flex-col gap-2.5"
            >
              {subtitles.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-gray-500 gap-2">
                  <span className="text-4xl">💬</span>
                  <span className="text-sm">Субтитры появятся здесь</span>
                </div>
              ) : (
                subtitles.map((s, i) => (
                  <div
                    key={i}
                    className={`px-3 py-2.5 rounded-xl text-sm leading-relaxed ${
                      i === subtitles.length - 1
                        ? "bg-teal-600 text-white font-medium"
                        : "bg-gray-800 text-gray-300"
                    }`}
                  >
                    {s}
                  </div>
                ))
              )}
              {listening && (
                <div className="flex gap-1.5 px-3 py-2">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === "gestures" && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-500 text-sm">Основные жесты для повседневного общения</p>
            <button
              onClick={() => navigate("/modules/sign")}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors cursor-pointer flex-shrink-0"
            >
              🤟 AI-распознавание →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {gestures.map((g) => (
              <Card key={g.meaning} hover className="text-center p-4">
                <div className="text-4xl mb-2">{g.sign}</div>
                <div className="text-sm font-semibold text-gray-800 leading-tight">{g.meaning}</div>
                <div className="text-xs text-teal-600 mt-1 font-medium">{g.category}</div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Hearing;
