"use client";

import { useMounted } from "@/lib/use-mounted";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Mic, Pause, Play, Square, Volume2 } from "lucide-react";
import { VOCABULARY } from "@/data/vocabulary";
import { useProgress } from "@/stores/progress";
import { useSettings } from "@/stores/settings";
import { speak } from "@/lib/audio";
import { Badge, Button, Card, PinyinText, SectionHeader, Tabs } from "@/components/ui";

const TONE_PAIRS = [
  { a: "妈 mā", b: "马 mǎ", note: "1.º frente a 3.º: plano alto frente a baja-y-sube." },
  { a: "买 mǎi", b: "卖 mài", note: "3.º frente a 4.º: comprar y vender solo se distinguen por el tono." },
  { a: "四 sì", b: "十 shí", note: "El clásico 4/10: cuarto tono con s, segundo tono retroflejo." },
  { a: "问 wèn", b: "吻 wěn", note: "Preguntar frente a besar: cuidado con este par." },
  { a: "汤 tāng", b: "糖 táng", note: "Sopa y azúcar: 1.º frente a 2.º." },
];

const PHRASES = VOCABULARY.filter((w) => w.examples[0] && w.hsk <= 2)
  .slice(0, 24)
  .map((w) => w.examples[0]);

export default function SpeakingPage() {
  const progress = useProgress();
  const settings = useSettings();
  const [tab, setTab] = useState("phrases");
  const [index, setIndex] = useState(0);
  const [recording, setRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [micError, setMicError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const mounted = useMounted();

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  if (!mounted) return null;

  const phrase = PHRASES[index % PHRASES.length];

  async function startRecording() {
    setMicError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (e) => chunksRef.current.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        setAttempts((a) => a + 1);
        progress.logStudy(1, "speaking", 3);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      setMicError("No se pudo acceder al micrófono. Comprueba los permisos del navegador.");
    }
  }

  function stopRecording() {
    recorderRef.current?.stop();
    setRecording(false);
  }

  function playRecording() {
    if (!audioUrl) return;
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    const audio = new Audio(audioUrl);
    audioRef.current = audio;
    audio.onended = () => setPlaying(false);
    audio.play();
    setPlaying(true);
  }

  return (
    <div className="animate-fade-up">
      <SectionHeader
        seal="说"
        title="Laboratorio de pronunciación"
        subtitle="Escucha el modelo, grábate y compárate. La autoevaluación con el oído es la mejor herramienta."
      />

      <Tabs
        tabs={[
          { id: "phrases", label: "Frases y shadowing" },
          { id: "tones", label: "Pares de tonos" },
        ]}
        active={tab}
        onChange={setTab}
        className="mb-6"
      />

      {tab === "phrases" && (
        <div className="mx-auto max-w-xl">
          <Card className="p-6 text-center" key={index}>
            <Badge tone="accent">Frase {(index % PHRASES.length) + 1} de {PHRASES.length}</Badge>
            <p className="hanzi mt-4 text-3xl leading-snug" lang="zh-CN">{phrase.hanzi}</p>
            {settings.showPinyin && <PinyinText pinyin={phrase.pinyin} className="mt-2 block text-base" />}
            {settings.showTranslation && <p className="mt-1 text-sm text-ink-faint">{phrase.translation}</p>}

            <div className="mt-6 flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => speak(phrase.hanzi, { rate: settings.audioRate })}>
                <Volume2 className="h-4 w-4" /> Modelo
              </Button>
              <Button variant="outline" size="sm" onClick={() => speak(phrase.hanzi, { rate: 0.55 })}>
                <Volume2 className="h-4 w-4" /> Lento
              </Button>
              {!recording ? (
                <Button size="sm" onClick={startRecording}>
                  <Mic className="h-4 w-4" /> Grabar mi voz
                </Button>
              ) : (
                <Button size="sm" variant="danger" onClick={stopRecording}>
                  <Square className="h-4 w-4" /> Detener
                </Button>
              )}
              {audioUrl && !recording && (
                <Button size="sm" variant="secondary" onClick={playRecording}>
                  {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} Mi grabación
                </Button>
              )}
            </div>

            {recording && (
              <p className="mt-4 flex items-center justify-center gap-2 text-sm text-danger" role="status">
                <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-danger" /> Grabando… habla ahora
              </p>
            )}
            {micError && <p role="alert" className="mt-4 text-sm text-danger">{micError}</p>}
            {attempts > 0 && !recording && (
              <p className="mt-4 text-xs text-ink-faint">
                {attempts} {attempts === 1 ? "intento" : "intentos"} en esta sesión. Compara tu grabación con el modelo:
                ¿coinciden los tonos y el ritmo?
              </p>
            )}
          </Card>

          <div className="mt-4 flex justify-between">
            <Button variant="ghost" onClick={() => { setIndex((i) => Math.max(0, i - 1)); setAudioUrl(null); }} disabled={index === 0}>
              <ArrowLeft className="h-4 w-4" /> Anterior
            </Button>
            <Button variant="ghost" onClick={() => { setIndex((i) => i + 1); setAudioUrl(null); }}>
              Siguiente <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <Card className="mt-6 p-5">
            <h2 className="text-sm font-semibold">Técnica de shadowing</h2>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-ink-soft">
              <li>Escucha el modelo dos veces sin hablar.</li>
              <li>Repite a la vez que el audio, imitando melodía y ritmo.</li>
              <li>Grábate diciendo la frase sola y compárala con el modelo.</li>
              <li>Repite hasta que tu curva de tonos suene igual.</li>
            </ol>
          </Card>
        </div>
      )}

      {tab === "tones" && (
        <div className="mx-auto max-w-xl space-y-3">
          {TONE_PAIRS.map((pair, i) => (
            <Card key={i} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  {[pair.a, pair.b].map((item) => {
                    const [hanzi] = item.split(" ");
                    return (
                      <button
                        key={item}
                        onClick={() => speak(hanzi, { rate: 0.7 })}
                        className="rounded-xl border border-line px-4 py-2 text-center hover:border-accent cursor-pointer"
                      >
                        <span className="hanzi block text-2xl" lang="zh-CN">{hanzi}</span>
                        <PinyinText pinyin={item.split(" ")[1]} className="text-xs" />
                      </button>
                    );
                  })}
                </div>
                <p className="max-w-52 text-xs text-ink-faint">{pair.note}</p>
              </div>
            </Card>
          ))}
          <p className="text-xs text-ink-faint">
            Pulsa cada carácter para escucharlo. Practica hasta que distingas los pares sin mirar.
          </p>
        </div>
      )}
    </div>
  );
}
