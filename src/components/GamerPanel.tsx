import { useState } from "react";
import { X, Crosshair, Cpu, Zap } from "lucide-react";
import { executeCommand, executeAction } from "@/lib/android-bridge";

const CORRECT_PASSWORD = "DV10";

interface SwitchItemProps {
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  index: number;
}

function NeonSwitch({ label, description, enabled, onToggle, index }: SwitchItemProps) {
  return (
    <div
      className="flex items-center justify-between rounded-xl bg-panel-surface border border-panel-border p-4 animate-slide-up-fade glass-panel"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: "both" }}
    >
      <div className="flex-1 mr-3">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
          enabled
            ? "bg-neon animate-glow-switch"
            : "bg-muted"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-foreground transition-transform duration-300 ${
            enabled ? "translate-x-6" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

interface ActionButtonProps {
  label: string;
  deeplink?: string;
  index: number;
}

function ActionButton({ label, deeplink, index }: ActionButtonProps) {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      onClick={() => {
        setClicked(true);
        if (deeplink) {
          window.location.href = deeplink;
        }
        executeAction(label);
        setTimeout(() => setClicked(false), 1500);
      }}
      className={`w-full py-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-300 animate-slide-up-fade border ${
        clicked
          ? "bg-neon text-primary-foreground border-neon-bright shadow-[0_0_20px_var(--neon-glow)]"
          : "bg-panel-surface text-foreground border-panel-border hover:border-neon hover:shadow-[0_0_15px_var(--neon-glow)] glass-panel"
      }`}
      style={{ animationDelay: `${index * 100}ms`, animationFillMode: "both" }}
    >
      {clicked ? "✓ Ativado" : label}
    </button>
  );
}

const TABS = [
  { icon: Crosshair, label: "Funções" },
  { icon: Cpu, label: "Otimização" },
  { icon: Zap, label: "Ações" },
];

export default function GamerPanel() {
  const [screen, setScreen] = useState<"login" | "panel">("login");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [switches, setSwitches] = useState({
    recoil: false,
    aimbot: false,
    precision: false,
    fps: false,
    inputLag: false,
    optimize: false,
    delay: false,
  });
  const [fadeOut, setFadeOut] = useState(false);

  const handleLogin = () => {
    if (password === CORRECT_PASSWORD) {
      setFadeOut(true);
      setTimeout(() => {
        setScreen("panel");
        setFadeOut(false);
      }, 400);
    } else {
      setError(true);
      setTimeout(() => setError(false), 1500);
    }
  };

  const handleClose = () => {
    setFadeOut(true);
    setTimeout(() => {
      setScreen("login");
      setPassword("");
      setActiveTab(0);
      setSwitches({ recoil: false, aimbot: false, precision: false, fps: false, inputLag: false, optimize: false, delay: false });
      setFadeOut(false);
    }, 400);
  };

  const toggleSwitch = (key: keyof typeof switches) => {
    const newValue = !switches[key];
    setSwitches((prev) => ({ ...prev, [key]: newValue }));
    executeCommand(key, newValue);
  };

  if (screen === "login") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div
          className={`w-full max-w-sm rounded-3xl bg-panel-bg border border-panel-border p-8 glass-panel transition-all duration-400 ${
            fadeOut ? "opacity-0 translate-y-4" : "animate-slide-up-fade"
          }`}
        >
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-neon/20 border border-neon/40 flex items-center justify-center mb-4 animate-neon-pulse">
              <Crosshair className="w-8 h-8 text-neon-bright" />
            </div>
            <h1 className="text-2xl font-black uppercase tracking-widest text-foreground neon-text">
              External
            </h1>
            <p className="text-xs text-muted-foreground mt-1 tracking-wider">PAINEL PROFISSIONAL</p>
          </div>

          {/* Input */}
          <div className="space-y-4">
            <input
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleLogin()}
              className={`w-full px-4 py-3 rounded-xl bg-input border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-neon transition-all duration-300 ${
                error ? "border-destructive shake" : "border-panel-border"
              }`}
            />
            {error && (
              <p className="text-xs text-destructive text-center animate-slide-up-fade">
                Senha incorreta
              </p>
            )}
            <button
              onClick={handleLogin}
              className="w-full py-3 rounded-xl bg-neon text-primary-foreground font-bold text-sm uppercase tracking-wider hover:shadow-[0_0_25px_var(--neon-glow)] transition-all duration-300"
            >
              Entrar
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div
        className={`w-full max-w-sm rounded-3xl bg-panel-bg border border-panel-border glass-panel overflow-hidden transition-all duration-400 ${
          fadeOut ? "opacity-0 scale-95" : "animate-slide-up-fade"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-panel-border">
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-foreground neon-text">
            Painel External
          </h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg bg-panel-surface border border-panel-border flex items-center justify-center text-muted-foreground hover:text-destructive hover:border-destructive/50 transition-all duration-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex">
          {/* Sidebar tabs */}
          <div className="flex flex-col gap-2 p-3 border-r border-panel-border">
            {TABS.map((tab, i) => (
              <button
                key={i}
                onClick={() => setActiveTab(i)}
                className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  activeTab === i
                    ? "bg-neon/20 border border-neon/50 text-neon-bright shadow-[0_0_12px_var(--neon-glow)]"
                    : "bg-panel-surface border border-transparent text-muted-foreground hover:text-foreground hover:border-panel-border"
                }`}
                title={tab.label}
              >
                <tab.icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 p-4 space-y-3 min-h-[320px]" key={activeTab}>
            {activeTab === 0 && (
              <>
                <NeonSwitch label="Reduzir recuo" description="Reduz o recuo da arma" enabled={switches.recoil} onToggle={() => toggleSwitch("recoil")} index={0} />
                <NeonSwitch label="Aimbot legit" description="Aimbot disfarçado" enabled={switches.aimbot} onToggle={() => toggleSwitch("aimbot")} index={1} />
                <NeonSwitch label="Aumentar precisão" description="Aumenta a precisão" enabled={switches.precision} onToggle={() => toggleSwitch("precision")} index={2} />
              </>
            )}
            {activeTab === 1 && (
              <>
                <NeonSwitch label="Forçar 120 fps" description="Força maior taxa de atualização possível" enabled={switches.fps} onToggle={() => toggleSwitch("fps")} index={0} />
                <NeonSwitch label="Diminuir Input Lag" description="Melhora o tempo de resposta" enabled={switches.inputLag} onToggle={() => toggleSwitch("inputLag")} index={1} />
                <NeonSwitch label="Otimização Rápida" description="Otimizações gerais do sistema" enabled={switches.optimize} onToggle={() => toggleSwitch("optimize")} index={2} />
                <NeonSwitch label="Tirar Delay" description="Reduz atrasos visuais" enabled={switches.delay} onToggle={() => toggleSwitch("delay")} index={3} />
              </>
            )}
            {activeTab === 2 && (
              <div className="space-y-3">
                <ActionButton label="Injetar no Free Fire" deeplink="freefire://" index={0} />
                <ActionButton label="Injetar no Free Fire Max" deeplink="freefiremax://" index={1} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
