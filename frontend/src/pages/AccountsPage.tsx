import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'
import { Account } from '../types'

export function AccountsPage() {
  const [accounts, setAccounts] = useState<Account[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    institution: '',
    account_type: 'bank',
    balance: 0,
    current_balance: 0,
    currency: 'KZ',
    color: '#10b981',
    icon: 'wallet',
  })

  useEffect(() => {
    async function loadAccounts() {
      try {
        const { data } = await api.get<Account[]>('/api/accounts')
        setAccounts(data)
      } catch (err) {
        setError('Não foi possível carregar as contas')
      } finally {
        setLoading(false)
      }
    }

    loadAccounts()
  }, [])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      const { data } = await api.post<Account>('/api/accounts', form)
      setAccounts((prev) => [...prev, data])
      setForm({
        name: '',
        institution: '',
        account_type: 'bank',
        balance: 0,
        current_balance: 0,
        currency: 'KZ',
        color: '#10b981',
        icon: 'wallet',
      })
      setError('')
    } catch (err) {
      setError('Erro ao criar conta')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Contas</p>
        <h1 className="text-3xl font-semibold">Gerenciar contas</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Contas existentes</h2>
              <p className="mt-2 text-slate-400">Veja e gerencie seus saldos por conta.</p>
            </div>
          </div>

          {loading ? (
            <p className="mt-6 text-slate-300">Carregando contas...</p>
          ) : error ? (
            <p className="mt-6 text-rose-400">{error}</p>
          ) : accounts.length === 0 ? (
            <p className="mt-6 text-slate-300">Nenhuma conta cadastrada ainda.</p>
          ) : (
            <div className="mt-6 space-y-4">
              {accounts.map((account) => (
                <div key={account.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">{account.account_type}</p>
                      <h3 className="text-lg font-semibold">{account.name}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-slate-400">Saldo atual</p>
                      <p className="text-xl font-semibold">{account.currency} {account.current_balance.toFixed(2)}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Adicionar conta</h2>
          <p className="mt-2 text-slate-400">Crie uma nova conta rápida para começar a registrar transações.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">Nome</span>
                <input
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                  required
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Instituição</span>
                <input
                  value={form.institution}
                  onChange={(event) => setForm({ ...form, institution: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                />
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">Tipo</span>
                <select
                  value={form.account_type}
                  onChange={(event) => setForm({ ...form, account_type: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  <option value="bank">Banco</option>
                  <option value="wallet">Carteira</option>
                  <option value="cash">Dinheiro</option>
                  <option value="card">Cartão</option>
                  <option value="investment">Investimento</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Moeda</span>
                <select
                  value={form.currency}
                  onChange={(event) => setForm({ ...form, currency: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  <option value="KZ">KZ</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">Saldo inicial</span>
                <input
                  type="number"
                  value={form.balance}
                  onChange={(event) => setForm({ ...form, balance: Number(event.target.value), current_balance: Number(event.target.value) })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                />
              </label>
              <label className="block">
                <span className="text-sm text-slate-300">Cor</span>
                <input
                  type="color"
                  value={form.color}
                  onChange={(event) => setForm({ ...form, color: event.target.value })}
                  className="mt-2 h-12 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3"
                />
              </label>
            </div>

            <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
              Salvar conta
            </button>
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </form>
        </section>
      </div>
    </div>
  )
}
