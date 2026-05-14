import React from 'react';
import { motion } from 'motion/react';
import { Users, CheckCircle2, Clock, PieChart, MoreVertical, ChevronLeft, ChevronRight, FileDown, Plus } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell } from 'recharts';
import { cn } from '../lib/utils';

const data = [
  { name: 'JAN', value: 12400 },
  { name: 'FEB', value: 14500 },
  { name: 'MAR', value: 16800 },
  { name: 'APR', value: 13200 },
  { name: 'MAY', value: 15900 },
  { name: 'JUN', value: 18400 },
  { name: 'JUL', value: 20100 },
  { name: 'AUG', value: 17800 },
  { name: 'SEP', value: 14200 },
  { name: 'OCT', value: 11900 },
  { name: 'NOV', value: 12800 },
  { name: 'DEC', value: 13600 },
];

export default function LandlordDashboard() {
  const kpis = [
    { title: 'Total Tenants', value: '142', change: '+12%', icon: Users, color: 'bg-primary-container', text: 'text-on-primary-container' },
    { title: 'Paid', value: '108', change: 'On Time', icon: CheckCircle2, color: 'bg-secondary', text: 'text-white' },
    { title: 'Waiting', value: '26', change: '24h Left', icon: Clock, color: 'bg-tertiary-container', text: 'text-on-tertiary-container' },
    { title: 'Partial', value: '8', change: 'Follow up', icon: PieChart, color: 'bg-soft-sky', text: 'text-primary' },
  ];

  const tenants = [
    { id: 1, name: 'Jordan Davies', email: 'j.davies@email.com', unit: 'Maple Gardens, #402', status: 'Paid', amount: '$2,450.00', date: 'Oct 01, 2024' },
    { id: 2, name: 'Sarah Miller', email: 's.miller@email.com', unit: 'Oak Tower, #12B', status: 'Waiting', amount: '$1,800.00', date: 'Oct 05, 2024' },
    { id: 3, name: 'Robert Harrison', email: 'rob.h@email.com', unit: 'Maple Gardens, #105', status: 'Partial', amount: '$1,200.00', subAmount: '/ $2,400', date: 'Oct 03, 2024' },
    { id: 4, name: 'Emma Watson', email: 'emma.w@email.com', unit: 'Riverside View, #02', status: 'Late', amount: '$3,100.00', date: 'Sep 28, 2024' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header>
        <h2 className="text-4xl font-black text-on-surface">Portfolio Overview</h2>
        <p className="text-on-surface-variant font-medium">Manage your properties and tenant statuses in real-time.</p>
      </header>

      {/* KPI Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={kpi.title}
            className={cn("p-6 rounded-3xl shadow-soft lift-hover flex flex-col justify-between min-h-[160px]", kpi.color)}
          >
            <div className="flex justify-between items-start">
              <div className="p-2 rounded-xl bg-white/20">
                <kpi.icon size={20} className={kpi.text} />
              </div>
              <span className={cn("text-[10px] font-black px-2 py-1 rounded-full bg-white/30 truncate", kpi.text)}>{kpi.change}</span>
            </div>
            <div>
              <p className={cn("text-[10px] font-black uppercase tracking-widest opacity-60 mb-1", kpi.text)}>{kpi.title}</p>
              <h3 className={cn("text-4xl font-black", kpi.text)}>{kpi.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-soft">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="text-2xl font-black text-on-background">Monthly Rent Collection</h3>
              <p className="text-xs text-on-surface-variant font-medium">Aggregated revenue across all properties</p>
            </div>
            <select className="bg-surface-container rounded-xl border-none text-xs font-black py-2 px-4 focus:ring-0">
              <option>Year 2024</option>
              <option>Year 2023</option>
            </select>
          </div>
          
          <div className="h-64 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 700, fill: '#3e4945' }} dy={10} />
                <Tooltip cursor={{ fill: 'transparent' }} content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-on-background text-white text-[10px] font-black py-1 px-3 rounded-lg shadow-xl">
                        ${(payload[0].value as number).toLocaleString()}
                      </div>
                    );
                  }
                  return null;
                }} />
                <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 6 ? '#006b5a' : '#84dcc6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-on-background text-white rounded-3xl p-8 shadow-soft flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black mb-2">Collection Health</h3>
            <p className="text-sm text-white/60 font-medium leading-relaxed">
              Average occupancy rate is at an all-time high of 96% this quarter.
            </p>
          </div>
          
          <div className="py-8 flex justify-center">
            <div className="relative size-40">
               <svg className="size-full transform -rotate-90">
                 <circle cx="80" cy="80" r="70" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="12" />
                 <circle cx="80" cy="80" r="70" fill="transparent" stroke="#84dcc6" strokeWidth="16" strokeDasharray={440} strokeDashoffset={440 * (1 - 0.96)} strokeLinecap="round" />
               </svg>
               <div className="absolute inset-0 flex flex-col items-center justify-center">
                 <span className="text-4xl font-black">96%</span>
                 <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Occupancy</span>
               </div>
            </div>
          </div>

          <button className="w-full py-4 bg-primary-container text-on-primary-container rounded-2xl font-black text-sm flex items-center justify-center gap-2 lift-hover">
            <FileDown size={18} />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Tenant Activity Table */}
      <section className="bg-white rounded-3xl shadow-soft overflow-hidden">
        <div className="p-8 border-b border-surface-container-highest flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="text-2xl font-black text-on-surface">Recent Tenant Activity</h3>
          <div className="flex bg-surface-container rounded-full p-1">
            <button className="px-5 py-2 rounded-full text-xs font-black bg-white text-primary shadow-sm transition-all">All</button>
            <button className="px-5 py-2 rounded-full text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">Paid</button>
            <button className="px-5 py-2 rounded-full text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">Waiting</button>
            <button className="px-5 py-2 rounded-full text-xs font-bold text-on-surface-variant hover:text-on-surface transition-colors">Partial</button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container/50">
              <tr>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Tenant</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Property / Unit</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Rent Status</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Amount</th>
                <th className="px-8 py-5 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Due Date</th>
                <th className="px-8 py-5 text-right font-bold text-on-surface-variant">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-container-highest">
              {tenants.map(t => (
                <tr key={t.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="size-9 rounded-full bg-soft-sky flex items-center justify-center text-primary font-black text-xs uppercase">
                        {t.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-black text-on-surface">{t.name}</p>
                        <p className="text-[10px] font-medium text-on-surface-variant">{t.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-sm font-medium text-on-surface-variant">{t.unit}</td>
                  <td className="px-8 py-5">
                    <span className={cn(
                      "inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                      t.status === 'Paid' ? "bg-primary-container text-on-primary-container" :
                      t.status === 'Waiting' ? "bg-tertiary-container text-on-tertiary-container" :
                      t.status === 'Partial' ? "border border-primary/20 text-primary" :
                      "bg-late-red/10 text-late-red"
                    )}>
                      <span className={cn("size-1.5 rounded-full", 
                        t.status === 'Paid' ? "bg-primary" : 
                        t.status === 'Waiting' ? "bg-tertiary" : 
                        t.status === 'Partial' ? "bg-primary" : 
                        "bg-late-red"
                      )} />
                      {t.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 font-black">
                    {t.amount}
                    {t.subAmount && <span className="text-[10px] font-medium text-on-surface-variant ml-1">{t.subAmount}</span>}
                  </td>
                  <td className={cn("px-8 py-5 text-sm font-black", t.status === 'Late' ? 'text-late-red' : 'text-on-surface-variant')}>
                    {t.date}
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-8 py-4 bg-surface-container/30 flex justify-between items-center text-xs text-on-surface-variant font-bold">
          <p>Showing 4 of 142 tenants</p>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors"><ChevronLeft size={16} /></button>
            <button className="p-2 rounded-lg hover:bg-surface-container-high transition-colors"><ChevronRight size={16} /></button>
          </div>
        </div>
      </section>

      {/* FAB */}
      <button className="fixed bottom-12 right-12 size-14 bg-primary text-white rounded-full shadow-xl flex items-center justify-center lift-hover group z-50">
        <Plus size={24} />
        <span className="absolute right-full mr-4 bg-on-background text-white text-[10px] font-black px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl">
          ADD TENANT
        </span>
      </button>
    </div>
  );
}
