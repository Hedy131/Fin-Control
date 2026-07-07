import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/accounts', label: 'Contas' },
  { to: '/transactions', label: 'Transações' },
  { to: '/categories', label: 'Categorias' },
  { to: '/budgets', label: 'Orçamentos' },
  { to: '/reports', label: 'Relatórios' },
  { to: '/settings', label: 'Configurações' },
]

export function Sidebar() {
  return (
    <aside className="w-full md:w-64 rounded-3xl bg-slate-900 p-6 text-slate-100 shadow-2xl">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">FIN-Control</p>
        <h2 className="mt-2 text-2xl font-semibold">Controle pessoal</h2>
      </div>
      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-2xl px-4 py-3 text-sm font-medium transition ${
                isActive ? 'bg-emerald-500 text-white' : 'text-slate-300 hover:bg-slate-800'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
