import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { featureAPI } from '../api';

const sampleFees = [
  { term: 'Autumn 2026', totalAmount: 45000, paidAmount: 30000, dueDate: '2026-10-20', status: 'Partial' },
  { term: 'Winter 2027', totalAmount: 42000, paidAmount: 0, dueDate: '2027-01-15', status: 'Pending' },
];

export default function Fees() {
  const [fees, setFees] = useState(sampleFees);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    featureAPI.getFees().then((response) => setFees(response.data)).catch(() => setFees(sampleFees));
    setPaymentHistory([
      { date: '2026-08-10', amount: 18000, receipt: 'REC-2026-001' },
      { date: '2026-09-11', amount: 12000, receipt: 'REC-2026-012' },
    ]);
  }, []);

  const totalDue = useMemo(() => fees.reduce((sum, fee) => sum + (fee.totalAmount - fee.paidAmount), 0), [fees]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-white/10 bg-slate-900/95 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Fees</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Fee Status</h1>
            <p className="mt-3 max-w-2xl text-slate-400 sm:text-lg">Track your fee payments, due dates, and outstanding balances.</p>
          </div>
          <button
            onClick={() => navigate('/')}
            className="rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-400 hover:bg-cyan-500/10"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.7fr_0.3fr]">
          <section className="space-y-6">
            {fees.length ? (
              fees.map((fee, index) => (
                <div key={`${fee.term}-${index}`} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl transition hover:-translate-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-semibold text-white">{fee.term}</h2>
                      <p className="mt-2 text-sm text-slate-400">Due {new Date(fee.dueDate).toLocaleDateString()}</p>
                    </div>
                    <span className={`rounded-full px-3 py-2 text-xs uppercase tracking-[0.16em] ${fee.status === 'Pending' ? 'bg-rose-500/15 text-rose-200' : 'bg-emerald-500/15 text-emerald-200'}`}>
                      {fee.status}
                    </span>
                  </div>
                  <div className="mt-6 grid gap-4 sm:grid-cols-2 text-slate-300">
                    <div>
                      <p className="text-sm">Total Amount</p>
                      <p className="mt-2 text-white">₹{fee.totalAmount.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm">Paid Amount</p>
                      <p className="mt-2 text-white">₹{fee.paidAmount.toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="mt-6 overflow-hidden rounded-full bg-slate-800">
                    <div className="h-3 rounded-full bg-cyan-500" style={{ width: `${Math.round((fee.paidAmount / fee.totalAmount) * 100)}%` }} />
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 text-center text-slate-400">No fee records available.</div>
            )}
          </section>

          <aside className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-6 shadow-xl">
            <p className="text-sm uppercase tracking-[0.18em] text-slate-400">Payment history</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                <p className="text-sm text-slate-400">Total outstanding</p>
                <p className="mt-2 text-3xl font-semibold text-white">₹{totalDue.toLocaleString()}</p>
              </div>
              {paymentHistory.map((payment, index) => (
                <div key={`${payment.receipt}-${index}`} className="rounded-3xl border border-white/10 bg-slate-950/90 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-400">{payment.date}</p>
                      <p className="mt-1 font-medium text-white">₹{payment.amount.toLocaleString()}</p>
                    </div>
                    <button
                      type="button"
                      className="rounded-3xl bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.16em] text-slate-200 transition hover:bg-white/10"
                    >
                      Download {payment.receipt}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
