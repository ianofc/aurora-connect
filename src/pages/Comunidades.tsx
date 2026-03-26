import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { useState } from "react";
import { Users, Calendar, Plus, Search, Globe, Lock, MapPin, Clock, ChevronRight, Star, UserPlus } from "lucide-react";

interface Community {
  id: number;
  name: string;
  avatar: string;
  members: number;
  description: string;
  isPrivate: boolean;
  category: string;
  joined: boolean;
}

interface Event {
  id: number;
  title: string;
  cover: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  community: string;
  going: boolean;
}

const communities: Community[] = [
  { id: 1, name: "Designers BR", avatar: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=100", members: 12400, description: "Comunidade para designers brasileiros compartilharem trabalhos e oportunidades.", isPrivate: false, category: "Design", joined: true },
  { id: 2, name: "Dev React", avatar: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=100", members: 8900, description: "Discussões sobre React, hooks, patterns e melhores práticas.", isPrivate: false, category: "Tecnologia", joined: true },
  { id: 3, name: "Fotografia & Arte", avatar: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=100", members: 6700, description: "Para amantes de fotografia e artes visuais.", isPrivate: false, category: "Arte", joined: false },
  { id: 4, name: "Startup Hub", avatar: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=100", members: 4200, description: "Networking para empreendedores e founders.", isPrivate: true, category: "Negócios", joined: false },
  { id: 5, name: "Gaming Fox", avatar: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=100", members: 15800, description: "Gamers unidos! Torneios, reviews e streams.", isPrivate: false, category: "Games", joined: true },
  { id: 6, name: "Fitness & Saúde", avatar: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=100", members: 3500, description: "Dicas de treino, nutrição e bem-estar.", isPrivate: false, category: "Saúde", joined: false },
];

const events: Event[] = [
  { id: 1, title: "Fox Design Summit 2025", cover: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400", date: "15 Abr 2025", time: "14:00", location: "Online", attendees: 340, community: "Designers BR", going: true },
  { id: 2, title: "React Conf Brasil", cover: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400", date: "22 Mai 2025", time: "09:00", location: "São Paulo, SP", attendees: 1200, community: "Dev React", going: false },
  { id: 3, title: "Torneio Fox Gaming", cover: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400", date: "10 Jun 2025", time: "18:00", location: "Online", attendees: 560, community: "Gaming Fox", going: false },
  { id: 4, title: "Workshop de Fotografia", cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400", date: "05 Jul 2025", time: "10:00", location: "Rio de Janeiro, RJ", attendees: 80, community: "Fotografia & Arte", going: true },
];

const tabs = ["Comunidades", "Eventos"];
const categories = ["Todas", "Design", "Tecnologia", "Arte", "Negócios", "Games", "Saúde"];

const Comunidades = () => {
  const [activeTab, setActiveTab] = useState("Comunidades");
  const [activeCategory, setActiveCategory] = useState("Todas");
  const [communityList, setCommunityList] = useState(communities);
  const [eventList, setEventList] = useState(events);
  const [showCreate, setShowCreate] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: "", description: "", isPrivate: false });

  const filteredCommunities = activeCategory === "Todas"
    ? communityList
    : communityList.filter((c) => c.category === activeCategory);

  const toggleJoin = (id: number) => {
    setCommunityList((prev) => prev.map((c) => c.id === id ? { ...c, joined: !c.joined, members: c.joined ? c.members - 1 : c.members + 1 } : c));
  };

  const toggleGoing = (id: number) => {
    setEventList((prev) => prev.map((e) => e.id === id ? { ...e, going: !e.going, attendees: e.going ? e.attendees - 1 : e.attendees + 1 } : e));
  };

  const createGroup = () => {
    if (!newGroup.name.trim()) return;
    const newCommunity: Community = {
      id: Date.now(),
      name: newGroup.name,
      avatar: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=100",
      members: 1,
      description: newGroup.description,
      isPrivate: newGroup.isPrivate,
      category: "Tecnologia",
      joined: true,
    };
    setCommunityList((prev) => [newCommunity, ...prev]);
    setNewGroup({ name: "", description: "", isPrivate: false });
    setShowCreate(false);
  };

  return (
    <MainLayout>
      <div className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display font-bold text-lg aurora-gradient-text">Comunidades & Eventos</h2>
          <button onClick={() => setShowCreate(true)} className="w-8 h-8 rounded-xl aurora-gradient flex items-center justify-center text-primary-foreground">
            <Plus size={16} />
          </button>
        </div>

        <div className="flex gap-1 mb-4">
          {tabs.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)} className={`flex-1 py-2 rounded-xl text-xs font-medium transition-all ${activeTab === t ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground"}`}>
              {t}
            </button>
          ))}
        </div>

        {/* Create Group Modal */}
        {showCreate && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-4 mb-4">
            <h3 className="text-sm font-semibold mb-3">Criar Comunidade</h3>
            <input
              value={newGroup.name}
              onChange={(e) => setNewGroup({ ...newGroup, name: e.target.value })}
              placeholder="Nome da comunidade"
              className="w-full h-9 px-3 rounded-xl bg-muted/50 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 mb-2"
            />
            <textarea
              value={newGroup.description}
              onChange={(e) => setNewGroup({ ...newGroup, description: e.target.value })}
              placeholder="Descrição"
              className="w-full h-16 px-3 py-2 rounded-xl bg-muted/50 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20 mb-2 resize-none"
            />
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-xs">
                <input type="checkbox" checked={newGroup.isPrivate} onChange={(e) => setNewGroup({ ...newGroup, isPrivate: e.target.checked })} className="rounded" />
                <Lock size={12} /> Comunidade privada
              </label>
              <div className="flex gap-2">
                <button onClick={() => setShowCreate(false)} className="px-3 py-1.5 rounded-lg text-xs text-muted-foreground hover:text-foreground">Cancelar</button>
                <button onClick={createGroup} className="px-4 py-1.5 rounded-lg aurora-gradient text-primary-foreground text-xs font-semibold">Criar</button>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === "Comunidades" && (
          <>
            <div className="flex gap-1.5 overflow-x-auto pb-2 mb-3">
              {categories.map((c) => (
                <button key={c} onClick={() => setActiveCategory(c)} className={`px-3 py-1.5 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all ${activeCategory === c ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground"}`}>
                  {c}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {filteredCommunities.map((c, i) => (
                <motion.div key={c.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }} className="glass rounded-2xl p-3 flex items-center gap-3">
                  <img src={c.avatar} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold truncate">{c.name}</span>
                      {c.isPrivate ? <Lock size={10} className="text-muted-foreground" /> : <Globe size={10} className="text-muted-foreground" />}
                    </div>
                    <p className="text-[10px] text-muted-foreground truncate">{c.description}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5"><Users size={10} /> {c.members.toLocaleString()} membros</p>
                  </div>
                  <button onClick={() => toggleJoin(c.id)} className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${c.joined ? "glass text-muted-foreground" : "aurora-gradient text-primary-foreground"}`}>
                    {c.joined ? "Membro" : "Entrar"}
                  </button>
                </motion.div>
              ))}
            </div>
          </>
        )}

        {activeTab === "Eventos" && (
          <div className="space-y-3">
            {eventList.map((e, i) => (
              <motion.div key={e.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="glass rounded-2xl overflow-hidden">
                <div className="relative h-32">
                  <img src={e.cover} alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                  <div className="absolute bottom-2 left-3 right-3">
                    <p className="text-sm font-bold text-foreground drop-shadow">{e.title}</p>
                    <p className="text-[10px] text-muted-foreground">{e.community}</p>
                  </div>
                </div>
                <div className="p-3 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Calendar size={10} /> {e.date} às {e.time}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1"><MapPin size={10} /> {e.location}</p>
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1"><Users size={10} /> {e.attendees} confirmados</p>
                  </div>
                  <button onClick={() => toggleGoing(e.id)} className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold transition-all ${e.going ? "glass text-primary" : "aurora-gradient text-primary-foreground"}`}>
                    {e.going ? "✓ Confirmado" : "Participar"}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Comunidades;
