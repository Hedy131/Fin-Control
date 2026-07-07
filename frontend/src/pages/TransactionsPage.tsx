import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'
import { Transaction, Category, Account } from '../types'

export function TransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    transaction_type: 'expense',
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: 0,
    category_id: '',
    account_id: '',
    observation: '',
    tags: '',
    recurring: false,
  })

  useEffect(() => {
    async function loadData() {
      try {
        const [txRes, catRes, accRes] = await Promise.all([
          api.get<Transaction[]>('/api/transactions'),
          api.get<Category[]>('/api/categories'),
          api.get<Account[]>('/api/accounts'),
        ])
        setTransactions(txRes.data)
        setCategories(catRes.data)
        setAccounts(accRes.data)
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
        amount: Number(form.amount),
        category_id: form.category_id ? Number(form.category_id) : null,
        account_id: form.account_id ? Number(form.account_id) : null,
      }
      const { data } = await api.post<Transaction>('/api/transactions', payload)
      setTransactions((prev) => [data, ...prev])
      setForm({
        transaction_type: 'expense',
        date: new Date().toISOString().split('T')[0],
        description: '',
        amount: 0,
        category_id: '',
        account_id: '',
        observation: '',
        tags: '',
        recurring: false,
      })
      setError('')
    } catch (err) {
      setError('Erro ao criar transação')
    }
  }

  async function handleDelete(id: number) {
    if (!confirm('Deseja realmente deletar esta transação?')) return
    try {
      await api.delete(`/api/transactions/${id}`)
      setTransactions((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError('Erro ao deletar transação')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Transações</p>
        <h1 className="text-3xl font-semibold">Registrar receitas e despesas</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Histórico de transações</h2>
              <p className="mt-2 text-slate-400">Acompanhe todas as suas movimentações financeiras.</p>
            </div>
          </div>

          {loading ? (
            <p className="mt-6 text-slate-300">Carregando transações...</p>
          ) : error ? (
            <p className="mt-6 text-rose-400">{error}</p>
          ) : transactions.length === 0 ? (
            <p className="mt-6 text-slate-300">Nenhuma transação registrada ainda.</p>
          ) : (
            <div className="mt-6 space-y-3">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`inline-block h-3 w-3 rounded-full ${tx.transaction_type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                      <p className="font-semibold">{tx.description}</p>
                    </div>
                    <p className="mt-1 text-sm text-slate-400">{tx.date}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-semibold ${tx.transaction_type === 'income' ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {tx.transaction_type === 'income' ? '+' : '-'} {Math.abs(tx.amount).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(tx.id)}
                    className="ml-4 rounded-lg bg-rose-500/20 px-2 py-1 text-sm text-rose-400 hover:bg-rose-500/30"
                  >
                    Deletar
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Adicionar transação</h2>
          <p className="mt-2 text-slate-400">Registre uma nova receita ou despesa.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm text-slate-300">Tipo</span>
              <select
                value={form.transaction_type}
                onChange={(e) => setForm({ ...form, transaction_type: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              >
                <option value="expense">Despesa</option>
                <option value="income">Receita</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Descrição</span>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Valor</span>
              <input
                type="number"
                step="0.01"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Data</span>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Categoria</span>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              >
                <option value="">Selecione...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Conta</span>
              <select
                value={form.account_id}
                onChange={(e) => setForm({ ...form, account_id: e.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              >
                <option value="">Selecione...</option>
                {accounts.map((acc) => (
                  <option key={acc.id} value={acc.id}>
                    {acc.name}
                  </option>
                ))}
              </select>
            </label>

            <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
              Registrar transação
            </button>
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </form>
        </section>
      </div>
    </div>
  )
}
