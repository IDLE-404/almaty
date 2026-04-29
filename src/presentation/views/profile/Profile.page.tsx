import { useState } from "react";
import { useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import type { UserEntity } from "@/domain/entities/user/UserEntity";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

const moduleLabels: Record<string, { icon: string; label: string }> = {
  vision: { icon: "👁️", label: "Вижу" },
  hearing: { icon: "👂", label: "Слышу" },
  learning: { icon: "📚", label: "Учусь" },
  speech: { icon: "🗣️", label: "Говорю" },
};

const Profile = () => {
  const navigate = useNavigate();
  const { data: user } = useQuery<UserEntity | null>({ queryKey: ["currentUser"] });
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.username ?? "");

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-gray-900 mb-8">Профиль</h1>

      <Card className="mb-5">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-400 to-teal-400 flex items-center justify-center text-white text-3xl font-black shadow-md">
            {user?.username?.charAt(0).toUpperCase() ?? "?"}
          </div>
          <div className="flex-1">
            {editing ? (
              <div className="flex gap-2 items-center">
                <Input value={name} onChange={(e) => setName(e.target.value)} className="text-lg" />
                <Button size="sm" onClick={() => setEditing(false)}>Сохранить</Button>
              </div>
            ) : (
              <>
                <div className="text-2xl font-bold text-gray-900">{user?.username}</div>
                <div className="text-gray-500 text-sm">{user?.email}</div>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 bg-violet-100 text-violet-700 rounded-full text-xs font-medium">
                  {user?.role === "ADMIN" ? "👑 Администратор" : user?.role === "SPECIALIST" ? "🩺 Специалист" : "👤 Пользователь"}
                </div>
              </>
            )}
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="p-2 text-gray-400 hover:text-gray-600 cursor-pointer">✏️</button>
          )}
        </div>
      </Card>

      <Card className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Активные модули</h3>
          <button onClick={() => navigate("/profile/accessibility")} className="text-sm text-violet-600 hover:underline cursor-pointer">
            Изменить
          </button>
        </div>
        {user?.modules && user.modules.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {user.modules.map((m) => {
              const info = moduleLabels[m];
              return (
                <button
                  key={m}
                  onClick={() => navigate(`/modules/${m}`)}
                  className="flex items-center gap-2 px-4 py-2 bg-violet-50 border border-violet-200 text-violet-700 rounded-xl text-sm font-medium hover:bg-violet-100 transition-colors cursor-pointer"
                >
                  {info?.icon} {info?.label}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-4">
            <p className="text-gray-400 text-sm mb-3">Модули не выбраны</p>
            <Button size="sm" onClick={() => navigate("/onboarding")}>Настроить</Button>
          </div>
        )}
      </Card>

      <Card className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Настройки доступности</h3>
          <button onClick={() => navigate("/profile/accessibility")} className="text-sm text-violet-600 hover:underline cursor-pointer">
            Открыть
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <div className="text-xl font-bold text-violet-600">{user?.fontSize ?? 16}px</div>
            <div className="text-xs text-gray-500 mt-0.5">Шрифт</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <div className="text-sm font-bold text-violet-600">{user?.contrast === "normal" ? "Обычный" : user?.contrast === "high" ? "Высокий" : "Тёмный"}</div>
            <div className="text-xs text-gray-500 mt-0.5">Контраст</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-xl">
            <div className="text-sm font-bold text-violet-600">{user?.ttsEnabled ? "Вкл" : "Выкл"}</div>
            <div className="text-xs text-gray-500 mt-0.5">TTS</div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col gap-3">
        {[
          { icon: "⚙️", label: "Настройки доступности", path: "/profile/accessibility" },
          { icon: "💬", label: "Сообщество", path: "/community" },
          { icon: "📖", label: "Материалы", path: "/content" },
        ].map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="w-full py-3 px-5 bg-white border border-gray-200 rounded-2xl text-left text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer flex justify-between items-center"
          >
            <span>{item.icon} {item.label}</span>
            <span className="text-gray-400">→</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Profile;
