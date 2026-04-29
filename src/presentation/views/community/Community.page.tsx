import { useState } from "react";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const volunteers = [
  { id: 1, name: "Анна Петрова", specialty: "Жестовый язык", rating: 4.9, online: true, sessions: 128 },
  { id: 2, name: "Дмитрий Иванов", specialty: "Слабовидящие", rating: 4.8, online: true, sessions: 94 },
  { id: 3, name: "Мария Сидорова", specialty: "Речевые нарушения", rating: 5.0, online: false, sessions: 211 },
  { id: 4, name: "Алексей Козлов", specialty: "Когнитивные особенности", rating: 4.7, online: true, sessions: 67 },
];

const forumTopics = [
  { id: 1, title: "Лучшие приложения для незрячих в 2025?", author: "Иван К.", replies: 14, category: "Вижу", time: "2 ч назад" },
  { id: 2, title: "Как объяснить близким про СДВГ?", author: "Лена М.", replies: 23, category: "Учусь", time: "5 ч назад" },
  { id: 3, title: "Рекомендации по AAC-устройствам", author: "Сергей Т.", replies: 8, category: "Говорю", time: "1 д назад" },
  { id: 4, title: "Субтитры в видеозвонках — как настроить?", author: "Ольга В.", replies: 31, category: "Слышу", time: "2 д назад" },
];

const categoryColors: Record<string, string> = {
  "Вижу": "bg-violet-100 text-violet-700",
  "Слышу": "bg-teal-100 text-teal-700",
  "Учусь": "bg-amber-100 text-amber-700",
  "Говорю": "bg-rose-100 text-rose-700",
};

const mockMessages = [
  { id: 1, from: "volunteer", text: "Привет! Чем могу помочь сегодня?", time: "14:23" },
  { id: 2, from: "user", text: "Мне нужна помощь с настройкой субтитров", time: "14:24" },
  { id: 3, from: "volunteer", text: "Конечно! Давайте разберёмся. Какое устройство вы используете?", time: "14:24" },
];

const Community = () => {
  const [tab, setTab] = useState<"volunteers" | "forum" | "chat">("volunteers");
  const [messages, setMessages] = useState(mockMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const time = new Date().toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text: input, time }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: "volunteer", text: "Понял! Сейчас помогу.", time: new Date().toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" }) },
      ]);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
          💬
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Сообщество</h1>
          <p className="text-gray-500 text-sm">Волонтёры, форум и чат помощи</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {(["volunteers", "forum", "chat"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${
              tab === t ? "bg-teal-600 text-white shadow-md" : "bg-white border border-gray-200 text-gray-600 hover:border-teal-300"
            }`}
          >
            {t === "volunteers" ? "🙋 Волонтёры" : t === "forum" ? "📋 Форум" : "💬 Чат"}
          </button>
        ))}
      </div>

      {tab === "volunteers" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {volunteers.map((v) => (
            <Card key={v.id}>
              <div className="flex items-start gap-3">
                <div className="relative flex-shrink-0">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center text-white font-bold">
                    {v.name.charAt(0)}
                  </div>
                  <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${v.online ? "bg-green-400" : "bg-gray-300"}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-gray-900 text-sm truncate">{v.name}</div>
                  <div className="text-xs text-gray-500 truncate">{v.specialty}</div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className="text-xs text-amber-500 font-medium">★ {v.rating}</span>
                    <span className="text-xs text-gray-400">{v.sessions} сессий</span>
                    <span className={`text-xs font-medium ${v.online ? "text-green-600" : "text-gray-400"}`}>
                      {v.online ? "● Онлайн" : "Офлайн"}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setTab("chat")}
                  disabled={!v.online}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all flex-shrink-0 ${
                    v.online ? "bg-teal-600 text-white hover:bg-teal-700 cursor-pointer" : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {v.online ? "Написать" : "Офлайн"}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "forum" && (
        <div>
          <div className="flex gap-2 mb-4">
            <input
              placeholder="Задайте вопрос сообществу..."
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
            />
            <Button variant="secondary" className="flex-shrink-0">Создать</Button>
          </div>
          <div className="space-y-2.5">
            {forumTopics.map((t) => (
              <button key={t.id} className="w-full text-left p-4 bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-teal-200 transition-all cursor-pointer">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-gray-900 text-sm leading-snug">{t.title}</div>
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryColors[t.category]}`}>{t.category}</span>
                      <span className="text-xs text-gray-400">{t.author}</span>
                      <span className="text-xs text-gray-400">{t.time}</span>
                    </div>
                  </div>
                  <div className="text-center flex-shrink-0">
                    <div className="text-lg font-bold text-teal-600">{t.replies}</div>
                    <div className="text-xs text-gray-400">ответов</div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "chat" && (
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 p-4 border-b border-gray-100 bg-teal-50">
              <div className="w-9 h-9 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">А</div>
              <div>
                <div className="font-bold text-gray-900 text-sm">Анна Петрова</div>
                <div className="text-xs text-teal-600 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> Онлайн — волонтёр
                </div>
              </div>
            </div>

            <div className="h-64 overflow-y-auto p-4 flex flex-col gap-2.5">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm ${
                    msg.from === "user"
                      ? "bg-teal-600 text-white rounded-br-sm"
                      : "bg-gray-100 text-gray-800 rounded-bl-sm"
                  }`}>
                    {msg.text}
                    <div className={`text-xs mt-0.5 ${msg.from === "user" ? "text-teal-200" : "text-gray-400"}`}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-gray-100">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Введите сообщение..."
                  className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-400"
                />
                <button
                  onClick={sendMessage}
                  className="px-4 py-2.5 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors cursor-pointer text-sm font-medium flex-shrink-0"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
