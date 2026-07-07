import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { PinPage } from './pages/PinPage'
import { DashboardPage } from './pages/DashboardPage'
import { AccountsPage } from './pages/AccountsPage'
import { TransactionsPage } from './pages/TransactionsPage'
import { CategoriesPage } from './pages/CategoriesPage'
import { BudgetsPage } from './pages/BudgetsPage'
import { ReportsPage } from './pages/ReportsPage'
import { SettingsPage } from './pages/SettingsPage'

function ProtectedRoute({ children }: { children: JSX.Element }) {
  const authenticated = localStorage.getItem('fincontrol-auth') === 'true'
  return authenticated ? children : <Navigate to="/pin" replace />
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/pin" element={<PinPage />} />
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="min-h-screen bg-slate-950 p-4 text-slate-100 md:p-8">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row">
                  <Sidebar />
                  <main className="flex-1 rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
                    <Routes>
                      <Route path="/" element={<DashboardPage />} />
                      <Route path="/accounts" element={<AccountsPage />} />
                      <Route path="/transactions" element={<TransactionsPage />} />
                      <Route path="/categories" element={<CategoriesPage />} />
                      <Route path="/budgets" element={<BudgetsPage />} />
                      <Route path="/reports" element={<ReportsPage />} />
                      <Route path="/settings" element={<SettingsPage />} />
                    </Routes>
                  </main>
                </div>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
