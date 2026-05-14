import React from 'react';
import { motion } from 'motion/react';
import { CreditCard, Calendar, AlertTriangle, ArrowRight, Home, User, MessageSquare, Info } from 'lucide-react';
import { cn } from '../lib/utils';

export default function TenantDashboard() {
  const summaryCards = [
    { title: 'Monthly Rent', value: '$850.00', icon: CreditCard, color: 'bg-primary-container', text: 'text-on-primary-container' },
    { title: 'Due Date', value: 'May 30', icon: Calendar, color: 'bg-soft-sky', text: 'text-on-tertiary-container' },
    { title: 'Late Amount', value: '$0.00', icon: AlertTriangle, color: 'bg-error-container', text: 'text-on-error-container' },
  ];

  const payments = [
    { ref: 'INV-2024-04', date: 'Apr 01, 2024', amount: '$850.00', status: 'Paid' },
    { ref: 'INV-2024-03', date: 'Mar 01, 2024', amount: '$850.00', status: 'Paid' },
    { ref: 'INV-2024-02', date: 'Feb 01, 2024', amount: '$425.00', status: 'Partial' },
    { ref: 'INV-2024-01', date: 'Jan 01, 2024', amount: '$850.00', status: 'Late' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header>
        <h2 className="text-4xl font-black text-on-surface">Welcome home, Alex</h2>
        <p className="text-on-surface-variant font-medium">Your account is in good standing. Next payment is due soon.</p>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {summaryCards.map((card, idx) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={card.title}
            className={cn("p-6 rounded-3xl shadow-soft lift-hover flex flex-col justify-between min-h-[160px]", card.color)}
          >
            <div className="flex justify-between items-start">
              <span className={cn("font-bold", card.text)}>{card.title}</span>
              <card.icon size={20} className={card.text} />
            </div>
            <span className={cn("text-4xl font-black", card.text)}>{card.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Section */}
        <div className="lg:col-span-8 space-y-8">
          {/* Payment Card */}
          <div className="bg-white p-8 rounded-3xl shadow-soft">
            <h3 className="text-2xl font-black mb-8 text-on-background">Pay Your Rent</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-4">
                <p className="font-bold text-on-surface-variant mb-2">Select Payment Method</p>
                <div className="space-y-3">
                  <label className="flex items-center p-4 border-2 border-primary-container rounded-2xl bg-primary-container/5 cursor-pointer transition-all">
                    <input type="radio" name="payment" defaultChecked className="size-5 text-primary focus:ring-primary border-outline" />
                    <div className="ml-4 flex-1">
                      <span className="block font-bold">Bank Account (ACH)</span>
                      <span className="block text-xs text-on-surface-variant">Ending in •••• 8291</span>
                    </div>
                  </label>
                  <label className="flex items-center p-4 border-2 border-outline-variant rounded-2xl hover:border-primary-container transition-all cursor-pointer">
                    <input type="radio" name="payment" className="size-5 text-primary focus:ring-primary border-outline" />
                    <div className="ml-4 flex-1">
                      <span className="block font-bold">Credit Card</span>
                      <span className="block text-xs text-on-surface-variant">Ending in •••• 4432</span>
                    </div>
                  </label>
                </div>
              </div>

              <div className="bg-surface-container rounded-3xl p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Rent Amount</span>
                  <span className="font-bold">$850.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Utility Surcharge</span>
                  <span className="font-bold">$45.00</span>
                </div>
                <div className="pt-4 border-t border-outline-variant flex justify-between items-baseline">
                  <span className="text-xl font-black text-primary">Total Due</span>
                  <span className="text-3xl font-black text-primary">$895.00</span>
                </div>
                <button className="w-full bg-primary-container py-4 rounded-2xl font-black text-on-primary-container flex items-center justify-center gap-2 hover:brightness-95 transition-all mt-4">
                  Pay Now
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Payment History */}
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden">
            <div className="p-8 border-b border-surface-variant flex justify-between items-center">
              <h3 className="text-2xl font-black text-on-background">Payment History</h3>
              <button className="text-sm font-black text-primary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-high">
                  <tr>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Reference</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Date</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Amount</th>
                    <th className="px-8 py-4 text-xs font-bold uppercase tracking-wider text-on-surface-variant">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-variant">
                  {payments.map((p) => (
                    <tr key={p.ref} className="hover:bg-surface-container-low transition-colors">
                      <td className="px-8 py-5 font-black text-on-background">{p.ref}</td>
                      <td className="px-8 py-5 text-on-surface-variant">{p.date}</td>
                      <td className="px-8 py-5 font-bold">{p.amount}</td>
                      <td className="px-8 py-5">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter",
                          p.status === 'Paid' ? "bg-primary-container text-on-primary-container" :
                          p.status === 'Partial' ? "border border-primary text-primary" :
                          "bg-late-red text-white"
                        )}>
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-white rounded-3xl shadow-soft overflow-hidden">
            <div className="h-48 relative">
              <img 
                src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80" 
                alt="Property" 
                className="size-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-black text-primary">Active Lease</div>
            </div>
            <div className="p-8 space-y-6">
              <div>
                <h3 className="text-xl font-black text-on-background mb-1">Oakwood Residences</h3>
                <p className="text-sm text-on-surface-variant">4829 Willow Lane, Unit 4B, Austin TX</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">Property Manager</p>
                    <p className="text-sm font-black">Sarah Jenkins</p>
                  </div>
                  <button className="ml-auto p-2 rounded-full text-primary hover:bg-primary/5 transition-colors">
                    <MessageSquare size={18} />
                  </button>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="size-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-on-surface-variant">Lease Term</p>
                    <p className="text-sm font-black">12 Months (Ends Dec 2024)</p>
                  </div>
                </div>
              </div>

              <button className="w-full border-2 border-secondary py-3 rounded-2xl font-black text-secondary hover:bg-secondary/5 transition-all">
                Request Maintenance
              </button>
            </div>
          </div>

          <div className="bg-tertiary-container p-6 rounded-3xl shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <Info className="text-on-tertiary-container" size={20} />
              <h4 className="font-black text-on-tertiary-container">Quick Notice</h4>
            </div>
            <p className="text-sm text-on-tertiary-container/80 leading-relaxed">
              Maintenance will be checking the fire alarm systems in the building lobby this Friday between 10:00 AM and 12:00 PM. No access to units required.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
