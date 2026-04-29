import { useState } from "react";
import { useNavigate } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AuthRepositoryApi } from "@/data/repositories/auth/AuthRepositoryApi";
import { queryClient } from "@/core/utils/queryClient/queryClient";
import type { UserEntity, AccessibilityModule } from "@/domain/entities/user/UserEntity";
import { Button } from "@/shared/ui/Button";

const authRepo = new AuthRepositoryApi();

const moduleOptions = [
  {
    id: "vision" as AccessibilityModule,
    icon: "👁️",
    title: "Вижу",
    desc: "Для слабовидящих и незрячих",
    features: ["AI-описание изображений", "Чтение текста голосом", "Навигация голосом"],
    color: "violet",
  },
  {
    id: "hearing" as AccessibilityModule,
    icon: "👂",
    title: "Слышу",
    desc: "Для глухих и слабослышащих",
    features: ["Субтитры в реальном времени", "Жестовый перевод", "Визуальные оповещения"],
    color: "teal",
  },
  {
    id: "learning" as AccessibilityModule,
    icon: "📚",
    title: "Учусь",
    desc: "При аутизме, СДВГ, дислексии",
    features: ["Упрощение текстов", "Фокус-режим", "Аудиоверсии материалов"],
    color: "amber",
  },
  {
    id: "speech" as AccessibilityModule,
    icon: "🗣️",
    title: "Говорю",
    desc: "При нарушениях речи",
    features: ["AAC-доска символов", "Синтез голоса", "Предсказание слов"],
    color: "rose",
  },
];

const colorMap: Record<string, string> = {
  violet: "border-violet-400 bg-violet-50 ring-violet-400",
  teal: "border-teal-400 bg-teal-50 ring-teal-400",
  amber: "border-amber-400 bg-amber-50 ring-amber-400",
  rose: "border-rose-400 bg-rose-50 ring-rose-400",
};

const iconBg: Record<string, string> = {
  violet: "bg-violet-100 text-violet-600",
  teal: "bg-teal-100 text-teal-600",
  amber: "bg-amber-100 text-amber-600",
  rose: "bg-rose-100 text-rose-600",
};

const steps = [
  { label: "Модули", icon: "🧩" },
  { label: "Интерфейс", icon: "🎨" },
  { label: "Готово", icon: "🎉" },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const { data: user } = useQuery<UserEntity | null>({ queryKey: ["currentUser"] });
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState<Set<AccessibilityModule>>(new Set());
  const [fontSize, setFontSize] = useState(16);
  const [contrast, setContrast] = useState<"normal" | "high" | "dark">("normal");

  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      await authRepo.updateModules(Array.from(selected));
      return authRepo.updateAccessibility({ fontSize, contrast });
    },
    onSuccess: (updated) => {
      queryClient.setQueryData(["currentUser"], updated);
      setStep(2);
    },
  });

  const toggle = (id: AccessibilityModule) => {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  return (
    <div className="min-h-[calc(100svh-56px)] flex items-start sm:items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">

        {/* Progress stepper */}
        <div className="flex items-center justify-center mb-8">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                i === step ? "bg-violet-600 text-white shadow-md"
                : i < step ? "bg-teal-500 text-white"
                : "bg-gray-100 text-gray-400"
              }`}>
                <span>{i < step ? "✓" : s.icon}</span>
                <span className="hidden sm:inline">{s.label}</span>
                <span className="sm:hidden">{i + 1}</span>
              </div>
              {i < steps.length - 1 && (
                <div className={`w-6 sm:w-10 h-0.5 mx-1 ${i < step ? "bg-teal-400" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 0: Modules */}
        {step === 0 && (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
                Привет{user?.username ? `, ${user.username}` : ""}! 👋
              </h2>
              <p className="text-gray-500 mt-2">Выберите один или несколько модулей</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {moduleOptions.map((m) => {
                const active = selected.has(m.id);
                return (
                  <button
                    key={m.id}
                    onClick={() => toggle(m.id)}
                    className={`text-left p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                      active ? `${colorMap[m.color]} ring-2` : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${active ? iconBg[m.color] : "bg-gray-100"}`}>
                        {m.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900 mb-0.5">«{m.title}»</div>
                        <div className="text-xs text-gray-500 mb-2">{m.desc}</div>
                        <ul className="space-y-0.5">
                          {m.features.map((f) => (
                            <li key={f} className="text-xs text-gray-400 flex items-center gap-1.5">
                              <span className="text-teal-500 flex-shrink-0">✓</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {active && <span className="text-teal-500 text-lg flex-shrink-0">✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>
            <Button fullWidth size="lg" onClick={() => setStep(1)} disabled={selected.size === 0}>
              Далее →
            </Button>
            <p className="text-center text-xs text-gray-400 mt-3">Можно изменить в настройках профиля</p>
          </div>
        )}

        {/* Step 1: Interface */}
        {step === 1 && (
          <div>
            <div className="text-center mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Настройте интерфейс</h2>
              <p className="text-gray-500 mt-2 text-sm">Сделайте платформу удобной для себя</p>
            </div>
            <div className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-7 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Размер шрифта: <span className="text-violet-600">{fontSize}px</span>
                </label>
                <input
                  type="range" min={14} max={24} step={2}
                  value={fontSize}
                  onChange={(e) => setFontSize(Number(e.target.value))}
                  className="w-full accent-violet-600"
                />
                <div className="flex justify-between text-xs text-gray-400 mt-1">
                  <span>Мал.</span><span>Средн.</span><span>Больш.</span>
                </div>
                <p style={{ fontSize }} className="mt-3 text-gray-600 bg-gray-50 px-4 py-3 rounded-xl text-[length:inherit] leading-relaxed">
                  Пример текста — так будет выглядеть контент
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Тема оформления</label>
                <div className="grid grid-cols-3 gap-2">
                  {(["normal", "high", "dark"] as const).map((c) => (
                    <button
                      key={c}
                      onClick={() => setContrast(c)}
                      className={`py-3 px-2 rounded-xl border-2 text-xs sm:text-sm font-medium transition-all cursor-pointer text-center ${
                        contrast === c ? "border-violet-500 bg-violet-50 text-violet-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-xl mb-1">
                        {c === "normal" ? "🌤" : c === "high" ? "☀️" : "🌙"}
                      </div>
                      {c === "normal" ? "Обычная" : c === "high" ? "Контраст" : "Тёмная"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-3 mt-5">
              <button
                onClick={() => setStep(0)}
                className="px-5 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium text-sm cursor-pointer flex-shrink-0"
              >
                ← Назад
              </button>
              <Button fullWidth size="lg" onClick={() => mutate()} disabled={isPending}>
                {isPending ? "Сохраняю..." : "Сохранить →"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Done */}
        {step === 2 && (
          <div className="text-center py-4">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-5 text-4xl shadow-lg">
              🎉
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-3">Всё готово!</h2>
            <p className="text-gray-500 mb-6">
              Выбранные модули:{" "}
              {Array.from(selected).map((m) => moduleOptions.find((o) => o.id === m)?.icon).join("  ")}
            </p>
            <Button size="lg" onClick={() => navigate("/dashboard")}>
              Перейти к платформе →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Onboarding;
