import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { AuthRepositoryApi } from "@/data/repositories/auth/AuthRepositoryApi";
import { queryClient } from "@/core/utils/queryClient/queryClient";
import { Button } from "@/shared/ui/Button";
import { Input } from "@/shared/ui/Input";

const authRepo = new AuthRepositoryApi();

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending } = useMutation({
    mutationFn: () => authRepo.register(name, email, password),
    onSuccess: (user) => {
      queryClient.setQueryData(["currentUser"], user);
      navigate("/onboarding");
    },
  });

  const valid = name.trim().length > 1 && email.includes("@") && password.length >= 4;

  return (
    <div className="min-h-[calc(100svh-56px)] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-sm">

        <div className="text-center mb-7">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-teal-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl font-black">IH</span>
          </div>
          <h1 className="text-2xl font-black text-gray-900">Создать аккаунт</h1>
          <p className="text-gray-500 text-sm mt-1">Присоединяйтесь к IncluHub</p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col gap-4">
            <Input
              id="name"
              label="Имя"
              placeholder="Как вас зовут?"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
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
              placeholder="Минимум 4 символа"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && valid && mutate()}
            />

            <Button fullWidth size="lg" onClick={() => mutate()} disabled={isPending || !valid}>
              {isPending ? "Создаю аккаунт..." : "Зарегистрироваться →"}
            </Button>

            <p className="text-xs text-gray-400 text-center">
              Далее: выберете модули доступности
            </p>
          </div>
        </div>

        <p className="text-center text-sm text-gray-500 mt-5">
          Уже есть аккаунт?{" "}
          <Link to="/login" className="text-violet-600 font-semibold hover:underline">
            Войти
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
