import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'
import { Category } from '../types'

export function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [name, setName] = useState('')
  const [kind, setKind] = useState('expense')

  useEffect(() => {
    async function loadCategories() {
      try {
        const { data } = await api.get<Category[]>('/api/categories')
        setCategories(data)
      } catch (err) {
        setError('Não foi possível carregar categorias')
      } finally {
        setLoading(false)
      }
    }

    loadCategories()
  }, [])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      const { data } = await api.post<Category>('/api/categories', { name, kind, color: kind === 'income' ? '#10b981' : '#f59e0b', is_custom: true })
      setCategories((prev) => [...prev, data])
      setName('')
      setKind('expense')
      setError('')
    } catch (err) {
      setError('Erro ao criar categoria')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Categorias</p>
        <h1 className="text-3xl font-semibold">Organizar receitas e despesas</h1>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Categorias atuais</h2>
              <p className="mt-2 text-slate-400">Categorias padrão e personalizadas.</p>
            </div>
          </div>

          {loading ? (
            <p className="mt-6 text-slate-300">Carregando categorias...</p>
          ) : error ? (
            <p className="mt-6 text-rose-400">{error}</p>
          ) : categories.length === 0 ? (
            <p className="mt-6 text-slate-300">Nenhuma categoria encontrada.</p>
          ) : (
            <div className="mt-6 grid gap-4">
              {categories.map((category) => (
                <div key={category.id} className="rounded-3xl border border-slate-800 bg-slate-900 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-slate-400">{category.kind}</p>
                      <h3 className="text-lg font-semibold">{category.name}</h3>
                    </div>
                    <span className="rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ backgroundColor: category.color ?? '#334155' }}>
                      {category.is_custom ? 'custom' : 'padrão'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
          <h2 className="text-xl font-semibold">Nova categoria</h2>
          <p className="mt-2 text-slate-400">Adicione receitas ou despesas personalizadas.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <label className="block">
              <span className="text-sm text-slate-300">Nome da categoria</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm text-slate-300">Tipo</span>
              <select
                value={kind}
                onChange={(event) => setKind(event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              >
                <option value="expense">Despesa</option>
                <option value="income">Receita</option>
              </select>
            </label>

            <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
              Criar categoria
            </button>
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </form>
        </section>
      </div>
    </div>
  )
}
