import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AuthRepositoryApi } from "@/data/repositories/auth/AuthRepositoryApi";
import { queryClient } from "@/core/utils/queryClient/queryClient";
import type { UserEntity, AccessibilityModule } from "@/domain/entities/user/UserEntity";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const authRepo = new AuthRepositoryApi();

const moduleOptions = [
  { id: "vision" as AccessibilityModule, icon: "👁️", label: "Вижу", desc: "AI описание и OCR" },
  { id: "hearing" as AccessibilityModule, icon: "👂", label: "Слышу", desc: "Субтитры и жесты" },
  { id: "learning" as AccessibilityModule, icon: "📚", label: "Учусь", desc: "Упрощение и фокус" },
  { id: "speech" as AccessibilityModule, icon: "🗣️", label: "Говорю", desc: "AAC и синтез речи" },
];

const Accessibility = () => {
  const { data: user } = useQuery<UserEntity | null>({ queryKey: ["currentUser"] });
  const [modules, setModules] = useState<Set<AccessibilityModule>>(new Set(user?.modules ?? []));
  const [fontSize, setFontSize] = useState(user?.fontSize ?? 16);
  const [contrast, setContrast] = useState<"normal" | "high" | "dark">(user?.contrast ?? "normal");
  const [tts, setTts] = useState(user?.ttsEnabled ?? false);
  const [saved, setSaved] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await authRepo.updateModules(Array.from(modules));
      return authRepo.updateAccessibility({ fontSize, contrast, ttsEnabled: tts });
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["currentUser"], updated);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    },
  });

  const toggleModule = (id: AccessibilityModule) => {
    setModules((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center text-xl">⚙️</div>
        <div>
          <h1 className="text-2xl font-black text-gray-900">Настройки доступности</h1>
          <p className="text-gray-500 text-sm">Персонализируйте платформу под себя</p>
        </div>
      </div>

      {/* Modules */}
      <Card className="mb-5">
        <h3 className="font-bold text-gray-900 mb-4">Активные модули</h3>
        <div className="grid grid-cols-2 gap-3">
          {moduleOptions.map((m) => {
            const active = modules.has(m.id);
            return (
              <button
                key={m.id}
                onClick={() => toggleModule(m.id)}
                className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition-all cursor-pointer text-left ${active ? "border-violet-400 bg-violet-50" : "border-gray-200 hover:border-gray-300"}`}
              >
                <span className="text-2xl">{m.icon}</span>
                <div>
                  <div className={`font-semibold text-sm ${active ? "text-violet-700" : "text-gray-700"}`}>«{m.label}»</div>
                  <div className="text-xs text-gray-400">{m.desc}</div>
                </div>
                {active && <span className="ml-auto text-violet-500">✓</span>}
              </button>
            );
          })}
        </div>
      </Card>

      {/* Font size */}
      <Card className="mb-5">
        <h3 className="font-bold text-gray-900 mb-4">
          Размер шрифта: <span className="text-violet-600">{fontSize}px</span>
        </h3>
        <input type="range" min={14} max={24} step={2} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-violet-600" />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>A</span><span className="text-base">A</span><span className="text-xl">A</span>
        </div>
        <p style={{ fontSize }} className="mt-4 text-gray-600 bg-gray-50 px-4 py-3 rounded-xl">
          Пример текста с размером {fontSize}px
        </p>
      </Card>

      {/* Contrast */}
      <Card className="mb-5">
        <h3 className="font-bold text-gray-900 mb-4">Тема оформления</h3>
        <div className="grid grid-cols-3 gap-3">
          {([["normal", "🌤", "Обычная"], ["high", "☀️", "Высокий контраст"], ["dark", "🌙", "Тёмная"]] as const).map(([val, emoji, label]) => (
            <button
              key={val}
              onClick={() => setContrast(val)}
              className={`py-3 px-3 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer text-center ${contrast === val ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
            >
              <div className="text-xl mb-1">{emoji}</div>
              {label}
            </button>
          ))}
        </div>
      </Card>

      {/* TTS */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-gray-900">Озвучивание текста (TTS)</h3>
            <p className="text-sm text-gray-500 mt-0.5">Автоматически читать контент вслух</p>
          </div>
          <button
            onClick={() => setTts((v) => !v)}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer ${tts ? "bg-violet-600" : "bg-gray-300"}`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow ${tts ? "left-6" : "left-0.5"}`} />
          </button>
        </div>
      </Card>

      <Button fullWidth size="lg" onClick={() => mutate()} disabled={isPending}>
        {isPending ? "Сохраняю..." : saved ? "✅ Сохранено!" : "Сохранить настройки"}
      </Button>
    </div>
  );
};

export default Accessibility;
