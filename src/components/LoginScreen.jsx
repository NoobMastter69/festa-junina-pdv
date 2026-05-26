import { useState } from 'react'
import Bandeirinhas from './Bandeirinhas'
import { INITIAL_USERS } from '../data/initialData'

export default function LoginScreen({ onLogin }) {
  const [selectedName, setSelectedName] = useState(INITIAL_USERS[0].name)
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [shake, setShake] = useState(false)

  function handlePinInput(digit) {
    if (pin.length < 4) {
      setPin(p => p + digit)
      setError('')
    }
  }

  function handleBackspace() {
    setPin(p => p.slice(0, -1))
    setError('')
  }

  function handleClear() {
    setPin('')
    setError('')
  }

  function handleLogin() {
    const user = INITIAL_USERS.find(u => u.name === selectedName)
    if (!user) return

    if (pin === user.pin) {
      onLogin(user)
    } else {
      setError('PIN incorreto. Tente novamente.')
      setShake(true)
      setPin('')
      setTimeout(() => setShake(false), 600)
    }
  }

  const PAD = ['1','2','3','4','5','6','7','8','9','','0','⌫']

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-junina-brown">
      {/* Header */}
      <div className="w-full bg-junina-brown pt-6 pb-2 px-4 flex flex-col items-center">
        <Bandeirinhas />
        <h1 className="text-white text-2xl font-bold mt-4 text-center tracking-wide drop-shadow">
          PDV – FESTA JUNINA
        </h1>
        <p className="text-amber-300 text-sm mt-1 text-center">IFSP Itapetininga • 2º Info</p>
      </div>

      {/* Card de login */}
      <div className="mt-8 w-full max-w-sm px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-6 flex flex-col gap-5">
          <h2 className="text-center text-junina-brown font-bold text-lg">Quem está no caixa?</h2>

          {/* Seletor de nome */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">
              Vendedor
            </label>
            <select
              value={selectedName}
              onChange={e => { setSelectedName(e.target.value); setPin(''); setError('') }}
              className="w-full border-2 border-amber-300 rounded-xl px-4 py-3 text-gray-800 font-semibold text-base focus:outline-none focus:border-junina-orange bg-amber-50"
            >
              {INITIAL_USERS.map(u => (
                <option key={u.name} value={u.name}>{u.name}</option>
              ))}
            </select>
          </div>

          {/* Indicador de PIN */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block text-center">
              PIN (4 dígitos)
            </label>
            <div
              className={`flex justify-center gap-3 transition-transform ${shake ? 'animate-[wiggle_0.1s_ease_4]' : ''}`}
              style={shake ? { animation: 'shake 0.5s ease' } : {}}
            >
              {[0,1,2,3].map(i => (
                <div
                  key={i}
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center text-2xl font-bold transition-all
                    ${pin.length > i
                      ? 'border-junina-orange bg-junina-orange text-white'
                      : 'border-gray-300 bg-gray-100 text-transparent'}`}
                >
                  •
                </div>
              ))}
            </div>
          </div>

          {/* Teclado numérico */}
          <div className="grid grid-cols-3 gap-2">
            {PAD.map((key, i) => {
              if (key === '') return <div key={i} />
              if (key === '⌫') return (
                <button
                  key={i}
                  onClick={handleBackspace}
                  className="h-14 rounded-xl bg-red-100 text-red-600 font-bold text-xl active:scale-95 transition-transform flex items-center justify-center"
                >
                  ⌫
                </button>
              )
              return (
                <button
                  key={i}
                  onClick={() => handlePinInput(key)}
                  className="h-14 rounded-xl bg-gray-100 hover:bg-amber-100 active:bg-amber-200 text-gray-800 font-bold text-xl active:scale-95 transition-all"
                >
                  {key}
                </button>
              )
            })}
          </div>

          {/* Erro */}
          {error && (
            <p className="text-center text-red-500 text-sm font-medium">{error}</p>
          )}

          {/* Botão de entrar */}
          <button
            onClick={handleLogin}
            disabled={pin.length < 4}
            className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all active:scale-95
              ${pin.length === 4
                ? 'bg-junina-orange hover:bg-orange-700 shadow-lg'
                : 'bg-gray-300 cursor-not-allowed'}`}
          >
            ENTRAR
          </button>
        </div>
      </div>
    </div>
  )
}
