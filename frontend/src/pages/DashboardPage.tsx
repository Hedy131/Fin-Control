import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const chartData = [
  { name: 'Jan', income: 4200, expense: 3100 },
  { name: 'Fev', income: 4600, expense: 3400 },
  { name: 'Mar', income: 4800, expense: 3300 },
  { name: 'Abr', income: 5000, expense: 3600 },
]

export function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Painel</p>
        <h1 className="text-3xl font-semibold">Resumo financeiro</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-700/40 bg-emerald-950/40 p-4">
          <p className="text-sm text-emerald-300">Saldo total</p>
          <p className="mt-2 text-2xl font-semibold">KZ 84.250</p>
        </div>
        <div className="rounded-2xl border border-sky-700/40 bg-sky-950/40 p-4">
          <p className="text-sm text-sky-300">Receitas do mês</p>
          <p className="mt-2 text-2xl font-semibold">KZ 18.400</p>
        </div>
        <div className="rounded-2xl border border-rose-700/40 bg-rose-950/40 p-4">
          <p className="text-sm text-rose-300">Despesas do mês</p>
          <p className="mt-2 text-2xl font-semibold">KZ 12.130</p>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
        <h2 className="mb-4 text-xl font-semibold">Evolução mensal</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="income" fill="#10b981" />
            <Bar dataKey="expense" fill="#f43f5e" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
