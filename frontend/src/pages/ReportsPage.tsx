import { useEffect, useState } from 'react'
import api from '../lib/api'
import { Transaction } from '../types'

interface ReportData {
  total_income: number
  total_expense: number
  balance: number
  by_category: { [key: string]: number }
  transaction_count: number
}

export function ReportsPage() {
  const [report, setReport] = useState<ReportData>({
    total_income: 0,
    total_expense: 0,
    balance: 0,
    by_category: {},
    transaction_count: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadReport() {
      try {
        const { data } = await api.get<Transaction[]>('/api/transactions')
        const income = data
          .filter((t) => t.transaction_type === 'income')
          .reduce((sum, t) => sum + t.amount, 0)
        const expense = data
          .filter((t) => t.transaction_type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0)

        const byCategory: { [key: string]: number } = {}
        data.forEach((t) => {
          const catName = t.category_id ? `Categoria ${t.category_id}` : 'Sem categoria'
          byCategory[catName] = (byCategory[catName] || 0) + (t.transaction_type === 'expense' ? t.amount : 0)
        })

        setReport({
          total_income: income,
          total_expense: expense,
          balance: income - expense,
          by_category: byCategory,
          transaction_count: data.length,
        })
      } catch (err) {
        setError('Não foi possível carregar o relatório')
      } finally {
        setLoading(false)
      }
    }

    loadReport()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Relatórios</p>
          <h1 className="text-3xl font-semibold">Análises mensais e anuais</h1>
        </div>
        <div className="text-slate-300">Carregando relatório...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Relatórios</p>
        <h1 className="text-3xl font-semibold">Análises mensais e anuais</h1>
      </div>

      {error && <div className="text-rose-400">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4">
          <p className="text-sm text-emerald-400">Receitas</p>
          <p className="mt-2 text-2xl font-semibold text-emerald-400">KZ {report.total_income.toFixed(2)}</p>
        </div>
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4">
          <p className="text-sm text-rose-400">Despesas</p>
          <p className="mt-2 text-2xl font-semibold text-rose-400">KZ {report.total_expense.toFixed(2)}</p>
        </div>
        <div className={`rounded-2xl border p-4 ${report.balance >= 0 ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-rose-500/30 bg-rose-500/10'}`}>
          <p className={`text-sm ${report.balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>Saldo</p>
          <p className={`mt-2 text-2xl font-semibold ${report.balance >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            KZ {report.balance.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Despesas por categoria</h2>
          <div className="mt-6 space-y-3">
            {Object.entries(report.by_category).length === 0 ? (
              <p className="text-slate-400">Nenhuma despesa registrada.</p>
            ) : (
              Object.entries(report.by_category).map(([category, amount]) => (
                <div key={category} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-3">
                  <span className="text-slate-300">{category}</span>
                  <span className="font-semibold">KZ {amount.toFixed(2)}</span>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Resumo</h2>
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-3">
              <span className="text-slate-300">Total de transações</span>
              <span className="font-semibold">{report.transaction_count}</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-3">
              <span className="text-slate-300">Taxa de poupança</span>
              <span className="font-semibold">
                {report.total_income > 0 ? ((report.balance / report.total_income) * 100).toFixed(1) : 0}%
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-3">
              <span className="text-slate-300">Despesa média</span>
              <span className="font-semibold">
                KZ {report.transaction_count > 0 ? (report.total_expense / report.transaction_count).toFixed(2) : 0}
              </span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
