import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../lib/api'

export function PinPage() {
  const navigate = useNavigate()
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [resetMessage, setResetMessage] = useState('')

  async function handleSubmit(event: FormEvent) {
    event.preventDefault()
    try {
      const { data } = await api.post('/api/auth/verify', null, { params: { pin } })
      if (data.authenticated) {
        localStorage.setItem('fincontrol-auth', 'true')
        navigate('/')
      }
    } catch (err) {
      setError('PIN inválido ou bloqueado')
    }
  }

  async function handleResetPin() {
    try {
      const { data } = await api.post('/api/auth/reset')
      setResetMessage(data.message)
      setError('')
      setPin('')
    } catch (err) {
      setError('Não foi possível restaurar o PIN')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-slate-100">
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <h1 className="text-3xl font-semibold">FIN-Control</h1>
        <p className="mt-2 text-sm text-slate-400">Digite seu PIN para acessar</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <input
            value={pin}
            onChange={(event) => setPin(event.target.value)}
            className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-center text-2xl tracking-[0.4em]"
            placeholder="1234"
            maxLength={4}
            inputMode="numeric"
          />
          {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          {resetMessage ? <p className="text-sm text-emerald-400">{resetMessage}</p> : null}
          <button className="w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white" type="submit">
            Entrar
          </button>
          <button type="button" className="w-full rounded-2xl border border-slate-700 px-4 py-3 text-sm text-slate-300" onClick={handleResetPin}>
            Restaurar PIN para 1234
          </button>
        </form>
      </div>
    </div>
  )
}
