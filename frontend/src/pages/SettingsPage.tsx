import { useEffect, useState, type FormEvent } from 'react'
import api from '../lib/api'

interface SettingsForm {
  currency: string
  theme: 'light' | 'dark'
  date_format: string
}

function applyTheme(theme: 'light' | 'dark') {
  if (theme === 'light') {
    document.documentElement.classList.add('light')
  } else {
    document.documentElement.classList.remove('light')
  }
  localStorage.setItem('fincontrol-theme', theme)
}

export function SettingsPage() {
  const [settings, setSettings] = useState<SettingsForm>({
    currency: 'KZ',
    theme: 'dark',
    date_format: 'DD-MM-YYYY',
  })
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await api.get<SettingsForm>('/api/settings')
        setSettings(response.data)
        applyTheme(response.data.theme)
      } catch (err) {
        setError('Não foi possível carregar as configurações')
      } finally {
        setLoading(false)
      }
    }

    loadSettings()
  }, [])

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setStatus('')
    setError('')

    try {
      await api.put('/api/settings', settings)
      applyTheme(settings.theme)
      setStatus('Configurações salvas com sucesso!')
    } catch (err) {
      setError('Erro ao salvar as configurações')
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Configurações</p>
        <h1 className="text-3xl font-semibold">Ajustes do aplicativo</h1>
      </div>

      <section className="rounded-3xl border border-slate-800 bg-slate-950 p-6">
        {loading ? (
          <p className="text-slate-300">Carregando configurações...</p>
        ) : (
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="text-sm text-slate-300">Tema</span>
                <select
                  value={settings.theme}
                  onChange={(event) => setSettings({ ...settings, theme: event.target.value as 'light' | 'dark' })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  <option value="dark">Escuro</option>
                  <option value="light">Claro</option>
                </select>
              </label>

              <label className="block">
                <span className="text-sm text-slate-300">Moeda</span>
                <select
                  value={settings.currency}
                  onChange={(event) => setSettings({ ...settings, currency: event.target.value })}
                  className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
                >
                  <option value="KZ">KZ</option>
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                </select>
              </label>
            </div>

            <label className="block">
              <span className="text-sm text-slate-300">Formato de data</span>
              <input
                value={settings.date_format}
                onChange={(event) => setSettings({ ...settings, date_format: event.target.value })}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100"
              />
            </label>

            <button className="rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
              Salvar configurações
            </button>

            {status ? <p className="text-sm text-emerald-400">{status}</p> : null}
            {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          </form>
        )}
      </section>
    </div>
  )
}
