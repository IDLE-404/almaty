import { useEffect, useRef, useState, useCallback } from "react";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";

const HOLD_MS = 1500;

const gestureMap: Record<string, { emoji: string; ru: string }> = {
  Thumb_Up:    { emoji: "👍", ru: "Хорошо" },
  Thumb_Down:  { emoji: "👎", ru: "Плохо" },
  Open_Palm:   { emoji: "✋", ru: "Стоп" },
  Closed_Fist: { emoji: "✊", ru: "Да" },
  Victory:     { emoji: "✌️", ru: "Привет" },
  Pointing_Up: { emoji: "☝️", ru: "Внимание" },
  ILoveYou:    { emoji: "🤟", ru: "Люблю" },
};

const gestureHints = [
  { emoji: "👍", ru: "Хорошо", hint: "Большой палец вверх" },
  { emoji: "👎", ru: "Плохо", hint: "Большой палец вниз" },
  { emoji: "✋", ru: "Стоп", hint: "Открытая ладонь" },
  { emoji: "✊", ru: "Да", hint: "Сжатый кулак" },
  { emoji: "✌️", ru: "Привет", hint: "Два пальца вверх" },
  { emoji: "☝️", ru: "Внимание", hint: "Указательный палец" },
  { emoji: "🤟", ru: "Люблю", hint: "Большой + мизинец" },
];

type Status = "idle" | "loading" | "running" | "error";

const Sign = () => {
  const videoRef  = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recognizerRef = useRef<any>(null);
  const rafRef        = useRef<number | null>(null);
  const streamRef     = useRef<MediaStream | null>(null);
  const holdTimerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastGestureRef = useRef<string>("");

  const [status, setStatus]         = useState<Status>("idle");
  const [errorMsg, setErrorMsg]     = useState("");
  const [currentGesture, setCurrent] = useState<string | null>(null);
  const [holdProgress, setHoldProgress] = useState(0);
  const [phrase, setPhrase]         = useState<Array<{ emoji: string; ru: string }>>([]);
  const [speaking, setSpeaking]     = useState(false);
  const [tab, setTab]               = useState<"camera" | "dict">("camera");

  const stopCamera = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    streamRef.current?.getTracks().forEach((t) => t.stop());
    try { recognizerRef.current?.close(); } catch { /* ignore */ }
    recognizerRef.current = null;
    streamRef.current = null;
    setStatus("idle");
    setCurrent(null);
    setHoldProgress(0);
    lastGestureRef.current = "";
  }, []);

  const startCamera = useCallback(async () => {
    setStatus("loading");
    setErrorMsg("");
    try {
      const { GestureRecognizer, FilesetResolver, DrawingUtils } = await import("@mediapipe/tasks-vision");

      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@latest/wasm"
      );

      const recognizer = await GestureRecognizer.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/gesture_recognizer/gesture_recognizer/float16/1/gesture_recognizer.task",
          delegate: "GPU",
        },
        runningMode: "VIDEO",
        numHands: 1,
      });

      recognizerRef.current = recognizer;

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      streamRef.current = stream;

      const video = videoRef.current!;
      video.srcObject = stream;
      await video.play();

      setStatus("running");

      // ── processing loop ──────────────────────────────────────────
      const processFrame = (timestamp: number) => {
        if (!videoRef.current || !canvasRef.current || !recognizerRef.current) return;

        const vid = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx || vid.readyState < 2) {
          rafRef.current = requestAnimationFrame(processFrame);
          return;
        }

        if (canvas.width !== vid.videoWidth || canvas.height !== vid.videoHeight) {
          canvas.width  = vid.videoWidth  || 640;
          canvas.height = vid.videoHeight || 480;
        }

        ctx.clearRect(0, 0, canvas.width, canvas.height);

        try {
          const result = recognizerRef.current.recognizeForVideo(vid, timestamp);

          // draw skeleton
          if (result.landmarks.length > 0) {
            const du = new DrawingUtils(ctx);
            for (const lm of result.landmarks) {
              du.drawConnectors(lm, GestureRecognizer.HAND_CONNECTIONS, {
                color: "#22D3EE",
                lineWidth: 2,
              });
              du.drawLandmarks(lm, { color: "#7C3AED", radius: 5, lineWidth: 1 });
            }
          }

          const name = result.gestures[0]?.[0]?.categoryName ?? "None";
          const info = gestureMap[name];

          if (info) {
            setCurrent(name);

            if (name !== lastGestureRef.current) {
              lastGestureRef.current = name;

              if (holdTimerRef.current)    clearTimeout(holdTimerRef.current);
              if (progressTimerRef.current) clearInterval(progressTimerRef.current);
              setHoldProgress(0);

              const start = Date.now();
              progressTimerRef.current = setInterval(() => {
                setHoldProgress(Math.min((Date.now() - start) / HOLD_MS, 1));
              }, 40);

              holdTimerRef.current = setTimeout(() => {
                clearInterval(progressTimerRef.current!);
                setHoldProgress(0);
                setPhrase((prev) => [...prev, info]);
                lastGestureRef.current = "";
              }, HOLD_MS);
            }
          } else {
            setCurrent(null);
            lastGestureRef.current = "";
            if (holdTimerRef.current)    clearTimeout(holdTimerRef.current);
            if (progressTimerRef.current) clearInterval(progressTimerRef.current);
            setHoldProgress(0);
          }
        } catch { /* frame error — skip */ }

        rafRef.current = requestAnimationFrame(processFrame);
      };

      rafRef.current = requestAnimationFrame(processFrame);

    } catch (err) {
      console.error(err);
      const msg = err instanceof Error ? err.message : String(err);
      setErrorMsg(msg.includes("Permission") || msg.includes("NotAllowed")
        ? "Нет доступа к камере. Разрешите доступ в браузере."
        : "Не удалось загрузить модель. Проверьте интернет-соединение.");
      setStatus("error");
    }
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const speak = (text: string) => {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.lang = "ru-RU";
    utt.rate = 0.9;
    utt.onstart = () => setSpeaking(true);
    utt.onend   = () => setSpeaking(false);
    window.speechSynthesis.speak(utt);
  };

  const phraseText = phrase.map((p) => p.ru).join(" ");
  const currentInfo = currentGesture ? gestureMap[currentGesture] : null;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">

      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-xl shadow-md flex-shrink-0">
          🤟
        </div>
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900">Жестовый язык → Текст</h1>
          <p className="text-gray-500 text-sm">Показывайте жесты — AI переводит в слова</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-5">
        {(["camera", "dict"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-xl font-medium text-sm transition-all cursor-pointer flex-shrink-0 ${
              tab === t
                ? "bg-indigo-600 text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-indigo-300"
            }`}
          >
            {t === "camera" ? "📷 Камера" : "📖 Словарь жестов"}
          </button>
        ))}
      </div>

      {tab === "camera" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

          {/* Camera feed */}
          <div className="flex flex-col gap-3">
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden aspect-video">
              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                style={{ transform: "scaleX(-1)" }}
                playsInline
                muted
              />
              <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full"
                style={{ transform: "scaleX(-1)" }}
              />

              {/* Overlay states */}
              {status === "idle" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
                  <div className="text-5xl">📷</div>
                  <p className="text-sm font-medium text-white/80">Нажмите «Включить камеру»</p>
                </div>
              )}
              {status === "loading" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/60 text-white">
                  <div className="w-10 h-10 border-4 border-white border-t-transparent rounded-full animate-spin" />
                  <div className="text-center">
                    <p className="font-semibold">Загружаю AI-модель...</p>
                    <p className="text-xs text-white/60 mt-1">~10 сек при первом запуске</p>
                  </div>
                </div>
              )}
              {status === "error" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/80 text-white p-4 text-center">
                  <div className="text-4xl">⚠️</div>
                  <p className="text-sm">{errorMsg}</p>
                  <button
                    onClick={startCamera}
                    className="px-4 py-2 bg-white text-gray-900 rounded-xl text-sm font-medium cursor-pointer"
                  >
                    Повторить
                  </button>
                </div>
              )}

              {/* Live gesture badge */}
              {status === "running" && currentInfo && (
                <div className="absolute top-3 left-3 right-3">
                  <div className="bg-black/70 backdrop-blur-sm rounded-2xl px-4 py-3 flex items-center gap-3">
                    <span className="text-3xl">{currentInfo.emoji}</span>
                    <div className="flex-1">
                      <div className="text-white font-bold">{currentInfo.ru}</div>
                      <div className="mt-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal-400 rounded-full transition-all"
                          style={{ width: `${holdProgress * 100}%` }}
                        />
                      </div>
                      <div className="text-white/50 text-xs mt-0.5">
                        {holdProgress < 1 ? "Удержите жест..." : "Записано!"}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* No hand detected */}
              {status === "running" && !currentInfo && (
                <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                  <div className="bg-black/50 text-white/60 text-xs px-3 py-1.5 rounded-full">
                    Покажите жест в камеру
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              {status !== "running" ? (
                <Button
                  fullWidth
                  className="bg-indigo-600 hover:bg-indigo-700 text-white"
                  onClick={startCamera}
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "Загружаю..." : "📷 Включить камеру"}
                </Button>
              ) : (
                <Button fullWidth variant="danger" onClick={stopCamera}>
                  ⏹ Выключить
                </Button>
              )}
            </div>

            <Card className="bg-indigo-50 border-indigo-100">
              <p className="text-xs font-semibold text-indigo-700 mb-2">💡 Как использовать</p>
              <ul className="space-y-1 text-xs text-indigo-600">
                <li>• Держите руку перед камерой</li>
                <li>• Покажите жест и удержите <strong>1.5 сек</strong></li>
                <li>• Жест добавится в фразу автоматически</li>
                <li>• Нажмите «Озвучить» чтобы прочитать вслух</li>
              </ul>
            </Card>
          </div>

          {/* Phrase panel */}
          <div className="flex flex-col gap-3">
            <Card className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 text-sm">Составленная фраза</h3>
                <button
                  onClick={() => setPhrase([])}
                  disabled={phrase.length === 0}
                  className="text-xs text-gray-400 hover:text-red-500 cursor-pointer disabled:opacity-30"
                >
                  🗑 Очистить
                </button>
              </div>

              {phrase.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-gray-300 gap-2">
                  <span className="text-3xl">✍️</span>
                  <p className="text-sm text-gray-400">Жесты появятся здесь</p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2 min-h-[80px]">
                  {phrase.map((p, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-50 border border-indigo-200 rounded-xl"
                    >
                      <span className="text-lg">{p.emoji}</span>
                      <span className="text-sm font-medium text-indigo-700">{p.ru}</span>
                      <button
                        onClick={() => setPhrase((prev) => prev.filter((_, j) => j !== i))}
                        className="text-indigo-300 hover:text-red-400 cursor-pointer ml-0.5 leading-none"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {phrase.length > 0 && (
                <>
                  <div className="mt-3 p-3 bg-gray-50 rounded-xl">
                    <p className="text-sm text-gray-700 font-medium">{phraseText}</p>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => speak(phraseText)}
                      disabled={speaking}
                      className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                        speaking
                          ? "bg-indigo-200 text-indigo-500 animate-pulse"
                          : "bg-indigo-600 text-white hover:bg-indigo-700"
                      }`}
                    >
                      {speaking ? "🔊 Говорю..." : "🔊 Озвучить"}
                    </button>
                    <button
                      onClick={() => setPhrase((prev) => prev.slice(0, -1))}
                      className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 text-sm cursor-pointer"
                    >
                      ⌫
                    </button>
                  </div>
                </>
              )}
            </Card>

            {/* Supported gestures mini grid */}
            <Card>
              <p className="text-xs font-semibold text-gray-500 mb-2">Поддерживаемые жесты</p>
              <div className="grid grid-cols-4 gap-1.5">
                {gestureHints.map((g) => (
                  <div key={g.ru} className="text-center">
                    <div className="text-2xl">{g.emoji}</div>
                    <div className="text-xs text-gray-500 mt-0.5 leading-tight">{g.ru}</div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {tab === "dict" && (
        <div>
          <p className="text-gray-500 text-sm mb-5">
            Покажите жест — AI распознаёт и добавляет в фразу. Держите жест <strong>1.5 секунды</strong> для подтверждения.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {gestureHints.map((g) => (
              <Card key={g.ru} className="flex items-center gap-4">
                <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0">
                  {g.emoji}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{g.ru}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{g.hint}</div>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-2xl">
            <p className="text-sm font-semibold text-amber-800 mb-1">📌 О модели</p>
            <p className="text-xs text-amber-700 leading-relaxed">
              Используется Google MediaPipe Gesture Recognition — работает прямо в браузере без сервера.
              Распознаёт 7 базовых жестов. В полной версии — полный словарь РЖЯ (русский жестовый язык) через LSTM-модель.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sign;
