import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { useState } from "react";
import { User, Bell, Shield, Lock, Globe, ChevronRight, Moon, Sun, Volume2, Eye, Key, Smartphone, Trash2, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";

const sections = [
  { id: "conta", label: "Conta", icon: User },
  { id: "notificacoes", label: "Notificações", icon: Bell },
  { id: "privacidade", label: "Privacidade", icon: Eye },
  { id: "seguranca", label: "Segurança", icon: Shield },
  { id: "idioma", label: "Idioma", icon: Globe },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

const Toggle = ({ value, onChange }: { value: boolean; onChange: () => void }) => (
  <button onClick={onChange} className={`w-10 h-5 rounded-full transition-all relative ${value ? "aurora-gradient" : "bg-muted"}`}>
    <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-primary-foreground shadow transition-transform ${value ? "translate-x-5.5 left-auto right-0.5" : "left-0.5"}`} />
  </button>
);

const Configuracoes = () => {
  const [activeSection, setActiveSection] = useState("conta");
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    pushNotif: true, emailNotif: false, soundNotif: true,
    profilePublic: true, showOnline: true, showLastSeen: false,
    twoFactor: false,
    language: "pt-BR",
  });

  const toggle = (key: keyof typeof settings) => setSettings((s) => ({ ...s, [key]: !s[key] }));

  const renderSection = () => {
    switch (activeSection) {
      case "conta":
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 glass rounded-xl">
              <img src="https://i.pravatar.cc/60?img=0" alt="" className="w-14 h-14 rounded-full" />
              <div className="flex-1"><p className="font-semibold text-sm">Seu Nome</p><p className="text-xs text-muted-foreground">@seunome</p></div>
              <button className="px-3 py-1.5 rounded-lg aurora-gradient text-primary-foreground text-xs font-medium">Editar</button>
            </div>
            {[{ label: "Email", value: "seu@email.com" }, { label: "Telefone", value: "+55 11 99999-9999" }, { label: "Aniversário", value: "01/01/2000" }].map((item) => (
              <div key={item.label} className="flex items-center justify-between p-3 glass rounded-xl">
                <div><p className="text-xs text-muted-foreground">{item.label}</p><p className="text-sm">{item.value}</p></div>
                <ChevronRight size={16} className="text-muted-foreground" />
              </div>
            ))}
            <div className="flex items-center justify-between p-3 glass rounded-xl">
              <div className="flex items-center gap-2"><Moon size={16} /><span className="text-sm">Tema escuro</span></div>
              <Toggle value={theme === "dark"} onChange={toggleTheme} />
            </div>
          </div>
        );
      case "notificacoes":
        return (
          <div className="space-y-3">
            {[
              { key: "pushNotif" as const, label: "Notificações push", desc: "Receba alertas em tempo real" },
              { key: "emailNotif" as const, label: "Notificações por email", desc: "Resumo diário por email" },
              { key: "soundNotif" as const, label: "Sons", desc: "Tocar sons de notificação" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-3 glass rounded-xl">
                <div><p className="text-sm">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle value={settings[item.key] as boolean} onChange={() => toggle(item.key)} />
              </div>
            ))}
          </div>
        );
      case "privacidade":
        return (
          <div className="space-y-3">
            {[
              { key: "profilePublic" as const, label: "Perfil público", desc: "Qualquer pessoa pode ver seu perfil" },
              { key: "showOnline" as const, label: "Mostrar status online", desc: "Outros veem quando você está online" },
              { key: "showLastSeen" as const, label: "Visto por último", desc: "Mostrar quando esteve online pela última vez" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between p-3 glass rounded-xl">
                <div><p className="text-sm">{item.label}</p><p className="text-[10px] text-muted-foreground">{item.desc}</p></div>
                <Toggle value={settings[item.key] as boolean} onChange={() => toggle(item.key)} />
              </div>
            ))}
          </div>
        );
      case "seguranca":
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 glass rounded-xl">
              <div className="flex items-center gap-2"><Key size={16} /><div><p className="text-sm">Verificação em duas etapas</p><p className="text-[10px] text-muted-foreground">Adicione uma camada extra de segurança</p></div></div>
              <Toggle value={settings.twoFactor} onChange={() => toggle("twoFactor")} />
            </div>
            <div className="p-3 glass rounded-xl cursor-pointer hover:bg-muted/30 transition-colors flex items-center justify-between">
              <div className="flex items-center gap-2"><Smartphone size={16} /><span className="text-sm">Sessões ativas</span></div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </div>
            <div className="p-3 glass rounded-xl cursor-pointer hover:bg-muted/30 transition-colors flex items-center justify-between">
              <div className="flex items-center gap-2"><Lock size={16} /><span className="text-sm">Alterar senha</span></div>
              <ChevronRight size={16} className="text-muted-foreground" />
            </div>
            <div className="p-3 glass rounded-xl cursor-pointer hover:bg-destructive/10 transition-colors flex items-center justify-between text-destructive">
              <div className="flex items-center gap-2"><Trash2 size={16} /><span className="text-sm">Excluir conta</span></div>
              <ChevronRight size={16} />
            </div>
          </div>
        );
      case "idioma":
        return (
          <div className="space-y-2">
            {[{ code: "pt-BR", label: "Português (Brasil)" }, { code: "en", label: "English" }, { code: "es", label: "Español" }, { code: "fr", label: "Français" }].map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSettings((s) => ({ ...s, language: lang.code }))}
                className={`w-full p-3 glass rounded-xl text-left text-sm transition-colors ${settings.language === lang.code ? "bg-primary/10 text-primary border-primary/30" : "hover:bg-muted/30"}`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        );
      case "analytics":
        return (
          <div className="space-y-3">
            <div className="glass rounded-2xl p-4 text-center">
              <BarChart3 size={32} className="mx-auto text-primary mb-2" />
              <h3 className="font-semibold text-sm mb-1">Painel de Analytics</h3>
              <p className="text-[10px] text-muted-foreground mb-3">Acompanhe o crescimento do seu perfil, engajamento e ganhos com presentes.</p>
              <button onClick={() => navigate("/analytics")} className="px-5 py-2 rounded-xl aurora-gradient text-primary-foreground text-xs font-semibold">
                Abrir Analytics
              </button>
            </div>
          </div>
        );
      default: return null;
    }
  };

  return (
    <MainLayout>
      <h2 className="font-display font-bold text-xl mb-4">Configurações</h2>
      <div className="flex gap-2 overflow-x-auto pb-3 mb-4">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${activeSection === s.id ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}
          >
            <s.icon size={14} /> {s.label}
          </button>
        ))}
      </div>
      <motion.div key={activeSection} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        {renderSection()}
      </motion.div>
    </MainLayout>
  );
};

export default Configuracoes;
