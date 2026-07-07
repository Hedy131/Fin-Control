import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'
import { Budget, Category } from '../types'

export function BudgetsPage() {
  const [budgets, setBudgets] = useState<Budget[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const currentMonth = new Date().toISOString().slice(0, 7)
  const [form, setForm] = useState({
    name: '',
    limit_amount: 0,
    month: currentMonth,
    category_id: '',
  })

  useEffect(() => {
    async function loadData() {
      try {
        const [budRes, catRes] = await Promise.all([
          api.get<Budget[]>('/api/budgets'),
          api.get<Category[]>('/api/categories'),
        ])
        setBudgets(budRes.data)
        setCategories(catRes.data)
      } catch (err) {
        setError('Não foi possível carregar os dados')
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      const payload = {
        ...form,
        limit_amount: Number(form.limit_amount),
        category_id: form.category_id ? Number(form.category_id) : null,
      }
      const { data } = await api.post<Budget>('/api/budgets', payload)
      setBudgets((prev) => [...prev, data])
      setForm({
        name: '',
        limit_amount: 0,
        month: currentMonth,
        category_id: '',
      })
      setError('')
    } catch (err) {
      setError('Erro ao criar orçamento')
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Deseja realmente deletar este orçamento?')) return
    try {
      await api.delete(`/api/budgets/${id}`)
      setBudgets((prev) => prev.filter((b) => b.id !== id))
    } catch (err) {
      setError('Erro ao deletar orçamento')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Orçamentos</p>
        <h1 className="text-3xl font-semibold">Definir limites mensais</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Orçamentos ativos</h2>
              <p className="mt-2 text-slate-400">Acompanhe seus limites de gastos por categoria.</p>
            </div>
          </div>

          {loading ? (
            <p className="mt-6 text-slate-300">Carregando orçamentos...</p>
          ) : error ? (
            <p className="mt-6 text-rose-400">{error}</p>
          ) : budgets.length === 0 ? (
            <p className="mt-6 text-slate-300">Nenhum orçamento definido ainda.</p>
          ) : (
            <div className="mt-6 space-y-4">
              {budgets.map((budget) => (
                <div key={budget.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{budget.name}</h3>
                      <p className="mt-2 text-sm text-slate-400">{budget.month}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <p className="text-sm text-slate-300">Limite: KZ {budget.limit_amount.toFixed(2)}</p>
                        <button
                          onClick={() => handleDelete(budget.id)}
                          className="rounded-lg bg-rose-500/20 px-2 py-1 text-sm text-rose-400 hover:bg-rose-500/30"
                        >
                          Deletar
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Novo orçamento</h2>
          <p className="mt-2 text-slate-400">Defina um limite para suas despesas.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm text-slate-300">Nome</span>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Limite (KZ)</span>
              <input
                type="number"
                step="0.01"
                value={form.limit_amount}
                onChange={(e) => setForm({ ...form, limit_amount: Number(e.target.value) })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Mês</span>
              <input
                type="month"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Categoria (opcional)</span>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              >
                <option value="">Todas as categorias</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
              Criar orçamento
            </button>
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </form>
        </section>
      </div>
    </div>
  )
}
