import { useState, useRef } from "react";
import { Button } from "@/shared/ui/Button";
import { Card } from "@/shared/ui/Card";

type Mode = "describe" | "ocr" | "scene";

const mockResults: Record<Mode, string> = {
  describe:
    "На изображении: светлая комната с большим окном. Через окно виден городской пейзаж — высокие здания и голубое небо с облаками. На переднем плане деревянный стол с ноутбуком и кружкой кофе. Слева — книжная полка с книгами.",
  ocr: "Текст на изображении:\n\n«Добро пожаловать в IncluHub!\nВаша персональная платформа доступности.\nВерсия 1.0 — 2025»",
  scene:
    "Сцена: интерьер\nОбъекты: стол, стул, окно, ноутбук, кружка, книги\nЦвета: бежевый, коричневый, белый, синий\nОсвещение: дневное, естественное",
};

const modes = [
  { id: "describe" as Mode, icon: "🔊", label: "Описать голосом" },
  { id: "ocr" as Mode, icon: "🔤", label: "Читать текст" },
  { id: "scene" as Mode, icon: "🌅", label: "Анализ сцены" },
];

const Vision = () => {
  const [mode, setMode] = useState<Mode>("describe");
  const [preview, setPreview] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setPreview(URL.createObjectURL(file));
    setResult(null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file?.type.startsWith("image/")) handleFile(file);
  };

  const analyze = async () => {
    if (!preview) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 1500));
    setResult(mockResults[mode]);
    setLoading(false);
  };

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ru-RU";
    utt.onstart = () => setSpeaking(true);
    utt.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(utt);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
          👁️
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Модуль «Вижу»</h1>
          <p className="text-gray-500 text-sm">AI описывает изображения и читает текст голосом</p>
        </div>
      </div>

      {/* Mode tabs */}
      <div className="flex gap-2 mb-5 overflow-x-auto pb-1">
        {modes.map((m) => (
          <button
            key={m.id}
            onClick={() => { setMode(m.id); setResult(null); }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl font-medium text-sm transition-all cursor-pointer whitespace-nowrap flex-shrink-0 ${
              mode === m.id
                ? "bg-violet-600 text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-violet-300"
            }`}
          >
            {m.icon} {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Upload */}
        <div className="flex flex-col gap-3">
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl overflow-hidden transition-all cursor-pointer ${
              preview ? "border-violet-300" : "border-gray-300 hover:border-violet-400"
            }`}
          >
            {preview ? (
              <div className="relative">
                <img src={preview} alt="preview" className="w-full h-56 object-cover" />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-white text-sm font-medium bg-black/50 px-3 py-1 rounded-lg">Заменить</span>
                </div>
              </div>
            ) : (
              <div className="h-56 flex flex-col items-center justify-center gap-3 text-gray-400">
                <span className="text-4xl">🖼️</span>
                <span className="font-medium text-sm">Перетащите или нажмите</span>
                <span className="text-xs text-gray-300">PNG, JPG, WEBP</span>
              </div>
            )}
          </div>
          <input
            ref={fileRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          <Button fullWidth onClick={analyze} disabled={!preview || loading}>
            {loading ? "Анализирую..." : "🔍 Анализировать"}
          </Button>
        </div>

        {/* Result */}
        <div className="flex flex-col gap-3">
          {loading ? (
            <Card className="flex-1 min-h-[200px] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-gray-500 text-sm">AI анализирует...</p>
              </div>
            </Card>
          ) : result ? (
            <Card className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-700">Результат</span>
                <button
                  onClick={speaking ? () => { window.speechSynthesis.cancel(); setSpeaking(false); } : () => speak(result)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    speaking ? "bg-red-100 text-red-600 animate-pulse" : "bg-violet-100 text-violet-600 hover:bg-violet-200"
                  }`}
                >
                  {speaking ? "⏹ Стоп" : "🔊 Читать"}
                </button>
              </div>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{result}</p>
            </Card>
          ) : (
            <Card className="flex-1 min-h-[200px] flex items-center justify-center">
              <div className="text-center text-gray-300">
                <span className="text-4xl block mb-2">✨</span>
                <p className="text-sm text-gray-400">Загрузите фото и нажмите «Анализировать»</p>
              </div>
            </Card>
          )}

          <Card className="bg-violet-50 border-violet-100">
            <p className="text-xs font-semibold text-violet-700 mb-2">💡 Советы</p>
            <ul className="space-y-1 text-xs text-violet-600">
              <li>• Чёткие, хорошо освещённые фото</li>
              <li>• Для OCR нужен читаемый текст</li>
              <li>• Результат озвучивается браузером</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Vision;
