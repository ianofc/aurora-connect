import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, Paperclip, Smile, Search, Phone, Video, MoreVertical, Check, CheckCheck } from "lucide-react";

interface Conversation {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  isGroup?: boolean;
}

interface Message {
  id: number;
  text: string;
  sent: boolean;
  time: string;
  read: boolean;
}

const conversations: Conversation[] = [
  { id: 1, name: "Ana Silva", avatar: "https://i.pravatar.cc/40?img=1", lastMessage: "Oi! Viu meu último post?", time: "2min", unread: 3, online: true },
  { id: 2, name: "Grupo Design", avatar: "https://i.pravatar.cc/40?img=10", lastMessage: "Pedro: Ficou incrível!", time: "15min", unread: 5, online: false, isGroup: true },
  { id: 3, name: "Pedro Lima", avatar: "https://i.pravatar.cc/40?img=2", lastMessage: "Vamos marcar!", time: "1h", unread: 0, online: true },
  { id: 4, name: "Maria Santos", avatar: "https://i.pravatar.cc/40?img=3", lastMessage: "Obrigada! 😊", time: "3h", unread: 0, online: false },
  { id: 5, name: "Lucas Oliveira", avatar: "https://i.pravatar.cc/40?img=4", lastMessage: "Show de bola!", time: "5h", unread: 0, online: true },
];

const chatMessages: Message[] = [
  { id: 1, text: "Oi! Como você está? 😊", sent: false, time: "10:30", read: true },
  { id: 2, text: "Estou ótimo! E você?", sent: true, time: "10:31", read: true },
  { id: 3, text: "Viu meu último post?", sent: false, time: "10:32", read: true },
  { id: 4, text: "Vi sim! Ficou incrível! 🔥", sent: true, time: "10:33", read: true },
  { id: 5, text: "Obrigada! Demorei pra editar haha", sent: false, time: "10:35", read: false },
];

const tabs = ["Privado", "Grupos"];

const Gaia = () => {
  const [activeTab, setActiveTab] = useState("Privado");
  const [selectedConv, setSelectedConv] = useState<Conversation | null>(conversations[0]);
  const [newMessage, setNewMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);

  const filteredConvs = conversations.filter((c) =>
    activeTab === "Grupos" ? c.isGroup : !c.isGroup
  );

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages([...messages, { id: Date.now(), text: newMessage, sent: true, time: "agora", read: false }]);
    setNewMessage("");
  };

  return (
    <MainLayout>
      <div className="glass rounded-2xl overflow-hidden h-[calc(100vh-6rem)] flex">
        {/* Conversation List */}
        <div className={`w-full sm:w-80 border-r border-border/30 flex flex-col ${selectedConv ? "hidden sm:flex" : "flex"}`}>
          <div className="p-3 border-b border-border/30">
            <h2 className="font-display font-bold text-lg aurora-gradient-text mb-2">Gaia</h2>
            <div className="flex gap-1 mb-2">
              {tabs.map((t) => (
                <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all ${activeTab === t ? "aurora-gradient text-primary-foreground" : "text-muted-foreground hover:bg-muted/50"}`}>
                  {t}
                </button>
              ))}
            </div>
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input placeholder="Buscar conversa..." className="w-full h-8 pl-8 pr-3 rounded-lg bg-muted/50 text-xs focus:outline-none" />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConvs.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConv(conv)}
                className={`flex items-center gap-2.5 p-3 cursor-pointer transition-colors ${selectedConv?.id === conv.id ? "bg-primary/5" : "hover:bg-muted/30"}`}
              >
                <div className="relative flex-shrink-0">
                  <img src={conv.avatar} alt="" className="w-10 h-10 rounded-full" />
                  {conv.online && <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-card" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold truncate">{conv.name}</span>
                    <span className="text-[10px] text-muted-foreground">{conv.time}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 rounded-full aurora-gradient text-[10px] font-bold flex items-center justify-center text-primary-foreground flex-shrink-0">
                    {conv.unread}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        {selectedConv ? (
          <div className={`flex-1 flex flex-col ${selectedConv ? "flex" : "hidden sm:flex"}`}>
            <div className="flex items-center justify-between p-3 border-b border-border/30">
              <div className="flex items-center gap-2.5">
                <button onClick={() => setSelectedConv(null)} className="sm:hidden text-muted-foreground mr-1">←</button>
                <div className="relative">
                  <img src={selectedConv.avatar} alt="" className="w-9 h-9 rounded-full" />
                  {selectedConv.online && <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-green-500 border border-card" />}
                </div>
                <div>
                  <p className="text-sm font-semibold">{selectedConv.name}</p>
                  <p className="text-[10px] text-muted-foreground">{selectedConv.online ? "Online" : "Visto por último há 2h"}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[Phone, Video, MoreVertical].map((Icon, i) => (
                  <button key={i} className="nav-icon !p-2"><Icon size={16} /></button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sent ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-xs ${msg.sent ? "aurora-gradient text-primary-foreground rounded-br-sm" : "bg-muted rounded-bl-sm"}`}>
                    <p>{msg.text}</p>
                    <div className={`flex items-center justify-end gap-1 mt-0.5 ${msg.sent ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                      <span className="text-[9px]">{msg.time}</span>
                      {msg.sent && (msg.read ? <CheckCheck size={10} /> : <Check size={10} />)}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="p-3 border-t border-border/30 flex items-center gap-2">
              <button className="nav-icon !p-2"><Paperclip size={16} /></button>
              <button className="nav-icon !p-2"><Smile size={16} /></button>
              <input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder="Mensagem..."
                className="flex-1 h-9 px-3 rounded-xl bg-muted/50 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <motion.button whileTap={{ scale: 0.9 }} onClick={sendMessage} className="w-9 h-9 rounded-xl aurora-gradient flex items-center justify-center text-primary-foreground">
                <Send size={14} />
              </motion.button>
            </div>
          </div>
        ) : (
          <div className="hidden sm:flex flex-1 items-center justify-center">
            <div className="text-center">
              <p className="aurora-gradient-text font-display font-bold text-xl mb-1">Gaia</p>
              <p className="text-xs text-muted-foreground">Selecione uma conversa para começar</p>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Gaia;
