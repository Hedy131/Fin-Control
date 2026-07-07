import { useEffect, useState } from 'react'
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import api from '../lib/api'
import { Transaction, Account } from '../types'

interface ChartDataPoint {
  name: string
  income: number
  expense: number
}

export function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [chartData, setChartData] = useState<ChartDataPoint[]>([])
  const [totalBalance, setTotalBalance] = useState(0)
  const [monthlyIncome, setMonthlyIncome] = useState(0)
  const [monthlyExpense, setMonthlyExpense] = useState(0)

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const [txRes, accRes] = await Promise.all([
          api.get<Transaction[]>('/api/transactions'),
          api.get<Account[]>('/api/accounts'),
        ])

        const txs = txRes.data
        const accs = accRes.data
        setTransactions(txs)
        setAccounts(accs)

        // Calculate total balance from accounts
        const balance = accs.reduce((sum, acc) => sum + acc.current_balance, 0)
        setTotalBalance(balance)

        // Calculate current month income and expenses
        const now = new Date()
        const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

        const monthlyTxs = txs.filter((t) => t.date.startsWith(currentMonth))
        const income = monthlyTxs
          .filter((t) => t.transaction_type === 'income')
          .reduce((sum, t) => sum + t.amount, 0)
        const expense = monthlyTxs
          .filter((t) => t.transaction_type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)

        setMonthlyIncome(income)
        setMonthlyExpense(expense)

        // Build chart data for the last 6 months
        const months = []
        const monthMap: { [key: string]: { income: number; expense: number } } = {}

        for (let i = 5; i >= 0; i--) {
          const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
          const monthStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
          const monthName = d.toLocaleString('pt-BR', { month: 'short' }).replace('.', '')
          months.push({ monthStr, monthName })
          monthMap[monthStr] = { income: 0, expense: 0 }
        }

        txs.forEach((t) => {
          const monthStr = t.date.slice(0, 7)
          if (monthMap[monthStr]) {
            if (t.transaction_type === 'income') {
              monthMap[monthStr].income += t.amount
            } else {
              monthMap[monthStr].expense += t.amount
            }
          }
        })

        const chartDataFormatted = months.map(({ monthStr, monthName }) => ({
          name: monthName,
          income: monthMap[monthStr].income,
          expense: monthMap[monthStr].expense,
        }))

        setChartData(chartDataFormatted)
      } catch (err) {
        console.error('Erro ao carregar dados do dashboard:', err)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
    // Reload dashboard data every 5 seconds to stay in sync
    const interval = setInterval(loadDashboardData, 5000)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Painel</p>
          <h1 className="text-3xl font-semibold">Resumo financeiro</h1>
        </div>
        <p className="text-slate-300">Carregando dados...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Painel</p>
        <h1 className="text-3xl font-semibold">Resumo financeiro</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-700/40 bg-emerald-950/40 p-4">
          <p className="text-sm text-emerald-300">Saldo total</p>
          <p className="mt-2 text-2xl font-semibold">KZ {totalBalance.toFixed(2)}</p>
          <p className="mt-1 text-xs text-slate-400">{accounts.length} conta(s)</p>
        </div>
        <div className="rounded-2xl border border-sky-700/40 bg-sky-950/40 p-4">
          <p className="text-sm text-sky-300">Receitas do mês</p>
          <p className="mt-2 text-2xl font-semibold">KZ {monthlyIncome.toFixed(2)}</p>
          <p className="mt-1 text-xs text-slate-400">Mês atual</p>
        </div>
        <div className="rounded-2xl border border-rose-700/40 bg-rose-950/40 p-4">
          <p className="text-sm text-rose-300">Despesas do mês</p>
          <p className="mt-2 text-2xl font-semibold">KZ {monthlyExpense.toFixed(2)}</p>
          <p className="mt-1 text-xs text-slate-400">Saldo: KZ {(monthlyIncome - monthlyExpense).toFixed(2)}</p>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
        <h2 className="mb-4 text-xl font-semibold">Evolução mensal</h2>
        {chartData.length > 0 ? (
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
        ) : (
          <p className="text-slate-400">Nenhuma transação registrada</p>
        )}
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-950 p-4">
        <h2 className="mb-4 text-xl font-semibold">Últimas transações</h2>
        {transactions.length === 0 ? (
          <p className="text-slate-400">Nenhuma transação registrada</p>
        ) : (
          <div className="space-y-2">
            {transactions.slice(0, 5).map((tx) => (
              <div key={tx.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-3">
                <div>
                  <p className="font-semibold">{tx.description}</p>
                  <p className="text-xs text-slate-400">{tx.date}</p>
                </div>
                <p className={`font-semibold ${tx.transaction_type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {tx.transaction_type === 'income' ? '+' : '-'} {Math.abs(tx.amount).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
