import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { AuthRepositoryApi } from "@/data/repositories/auth/AuthRepositoryApi";
import { queryClient } from "@/core/utils/queryClient/queryClient";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

const authRepo = new AuthRepositoryApi();

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending, isError } = useMutation({
    mutationFn: () => authRepo.login(email, password),
    onSuccess: (user) => {
      queryClient.setQueryData(["currentUser"], user);
      navigate(user.modules.length === 0 ? "/onboarding" : "/dashboard");
    },
  });

  return (
    <div className="min-h-[calc(100svh-56px)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">

        <div className="text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl font-black">IH</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900">Добро пожаловать</h1>
          <p className="text-gray-500 text-sm mt-1">Войдите в свой аккаунт IncluHub</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col gap-4">
            <Input
              id="email"
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <Input
              id="password"
              label="Пароль"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && email && mutate()}
            />

            {isError && (
              <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
                Неверный email или пароль
              </div>
            )}

            <Button fullWidth size="lg" onClick={() => mutate()} disabled={isPending || !email}>
              {isPending ? "Вхожу..." : "Войти"}
            </Button>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-xs text-gray-400">или</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <button
              onClick={() => { setEmail("demo@incluhub.app"); setPassword("demo"); }}
              className="w-full py-3 px-4 rounded-xl border-2 border-dashed border-gray-200 text-gray-500 hover:border-violet-300 hover:text-violet-600 transition-colors text-sm font-medium cursor-pointer"
            >
              👋 Войти как демо-пользователь
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          Нет аккаунта?{" "}
          <Link to="/register" className="text-violet-600 font-semibold hover:underline">
            Зарегистрироваться
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
