import MainLayout from "@/components/fox/MainLayout";
import { motion } from "framer-motion";
import { useState } from "react";
import { TrendingUp, Users, Heart, Gift, Eye, ArrowUpRight, ArrowDownRight, DollarSign, BarChart3 } from "lucide-react";
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

const followerGrowth = [
  { month: "Jan", seguidores: 1200 },
  { month: "Fev", seguidores: 1800 },
  { month: "Mar", seguidores: 2400 },
  { month: "Abr", seguidores: 3100 },
  { month: "Mai", seguidores: 4500 },
  { month: "Jun", seguidores: 5800 },
  { month: "Jul", seguidores: 7200 },
];

const engagementData = [
  { day: "Seg", likes: 320, comentarios: 45, shares: 18 },
  { day: "Ter", likes: 450, comentarios: 62, shares: 25 },
  { day: "Qua", likes: 280, comentarios: 38, shares: 12 },
  { day: "Qui", likes: 520, comentarios: 78, shares: 34 },
  { day: "Sex", likes: 680, comentarios: 95, shares: 42 },
  { day: "Sáb", likes: 410, comentarios: 55, shares: 28 },
  { day: "Dom", likes: 350, comentarios: 48, shares: 20 },
];

const earningsData = [
  { month: "Jan", ganhos: 150 },
  { month: "Fev", ganhos: 320 },
  { month: "Mar", ganhos: 480 },
  { month: "Abr", ganhos: 290 },
  { month: "Mai", ganhos: 620 },
  { month: "Jun", ganhos: 890 },
  { month: "Jul", ganhos: 1150 },
];

const giftBreakdown = [
  { name: "Estrela ⭐", value: 420, color: "hsl(45, 90%, 55%)" },
  { name: "Coração ❤️", value: 280, color: "hsl(0, 80%, 60%)" },
  { name: "Diamante 💎", value: 150, color: "hsl(200, 80%, 60%)" },
  { name: "Coroa 👑", value: 80, color: "hsl(35, 90%, 55%)" },
  { name: "Foguete 🚀", value: 45, color: "hsl(260, 70%, 60%)" },
];

const statCards = [
  { label: "Seguidores", value: "7.2K", change: "+12.5%", up: true, icon: Users },
  { label: "Engajamento", value: "4.8%", change: "+2.1%", up: true, icon: Heart },
  { label: "Visualizações", value: "24.5K", change: "-3.2%", up: false, icon: Eye },
  { label: "Ganhos (moedas)", value: "3.900", change: "+28.4%", up: true, icon: DollarSign },
];

const periods = ["7 dias", "30 dias", "3 meses", "6 meses", "1 ano"];

const Analytics = () => {
  const [period, setPeriod] = useState("30 dias");

  return (
    <MainLayout>
      <div className="mb-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={20} className="text-primary" />
            <h2 className="font-display font-bold text-lg aurora-gradient-text">Analytics</h2>
          </div>
          <div className="flex gap-1">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${period === p ? "aurora-gradient text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
          {statCards.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass rounded-2xl p-3.5"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-xl bg-primary/10 flex items-center justify-center">
                  <stat.icon size={16} className="text-primary" />
                </div>
                <span className={`text-[10px] font-semibold flex items-center gap-0.5 ${stat.up ? "text-green-500" : "text-red-500"}`}>
                  {stat.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                  {stat.change}
                </span>
              </div>
              <p className="font-display font-bold text-lg">{stat.value}</p>
              <p className="text-[10px] text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Follower Growth */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-4 mb-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-primary" />
            <h3 className="text-sm font-semibold">Crescimento de Seguidores</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={followerGrowth}>
              <defs>
                <linearGradient id="colorSeg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(190, 80%, 45%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(190, 80%, 45%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 50%, 0.1)" />
              <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
              <YAxis tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
              <Tooltip
                contentStyle={{
                  background: "hsl(225, 20%, 12%, 0.9)",
                  border: "1px solid hsl(225, 15%, 25%, 0.4)",
                  borderRadius: "12px",
                  fontSize: "11px",
                  color: "#fff",
                  backdropFilter: "blur(20px)",
                }}
              />
              <Area type="monotone" dataKey="seguidores" stroke="hsl(190, 80%, 45%)" fill="url(#colorSeg)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Engagement + Earnings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-2xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Heart size={16} className="text-secondary" />
              <h3 className="text-sm font-semibold">Engajamento Semanal</h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 50%, 0.1)" />
                <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(225, 20%, 12%, 0.9)",
                    border: "1px solid hsl(225, 15%, 25%, 0.4)",
                    borderRadius: "12px",
                    fontSize: "11px",
                    color: "#fff",
                  }}
                />
                <Bar dataKey="likes" fill="hsl(190, 80%, 45%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="comentarios" fill="hsl(260, 60%, 55%)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="shares" fill="hsl(170, 70%, 45%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-2xl p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <Gift size={16} className="text-accent" />
              <h3 className="text-sm font-semibold">Ganhos com Presentes</h3>
            </div>
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={earningsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 10%, 50%, 0.1)" />
                <XAxis dataKey="month" tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
                <YAxis tick={{ fontSize: 10 }} stroke="hsl(220, 10%, 50%, 0.5)" />
                <Tooltip
                  contentStyle={{
                    background: "hsl(225, 20%, 12%, 0.9)",
                    border: "1px solid hsl(225, 15%, 25%, 0.4)",
                    borderRadius: "12px",
                    fontSize: "11px",
                    color: "#fff",
                  }}
                />
                <Line type="monotone" dataKey="ganhos" stroke="hsl(170, 70%, 45%)" strokeWidth={2} dot={{ fill: "hsl(170, 70%, 45%)", r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Gift Breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-2xl p-4"
        >
          <h3 className="text-sm font-semibold mb-3">Distribuição de Presentes</h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={140} height={140}>
              <PieChart>
                <Pie data={giftBreakdown} cx="50%" cy="50%" innerRadius={35} outerRadius={60} dataKey="value" strokeWidth={0}>
                  {giftBreakdown.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {giftBreakdown.map((g) => (
                <div key={g.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: g.color }} />
                    <span className="text-xs">{g.name}</span>
                  </div>
                  <span className="text-xs font-semibold">{g.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </MainLayout>
  );
};

export default Analytics;
