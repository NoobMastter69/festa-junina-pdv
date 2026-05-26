import { useState } from 'react'
import Bandeirinhas from './Bandeirinhas'

const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function AdminPanel({ user, products, onAdd, onEdit, onDelete, onBack }) {
  const [name, setName] = useState('')
  const [price, setPrice] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editPrice, setEditPrice] = useState('')
  const [error, setError] = useState('')

  function handleAdd() {
    const p = parseFloat(price.replace(',', '.'))
    if (!name.trim()) return setError('Informe o nome do produto.')
    if (isNaN(p) || p <= 0) return setError('Informe um preço válido.')
    if (products.find(pr => pr.name.toLowerCase() === name.trim().toLowerCase()))
      return setError('Já existe um produto com esse nome.')
    onAdd({ name: name.trim(), price: p })
    setName('')
    setPrice('')
    setError('')
  }

  function startEdit(product) {
    setEditingId(product.id)
    setEditName(product.name)
    setEditPrice(String(product.price))
    setError('')
  }

  function handleSaveEdit() {
    const p = parseFloat(editPrice.replace(',', '.'))
    if (!editName.trim()) return setError('Informe o nome.')
    if (isNaN(p) || p <= 0) return setError('Preço inválido.')
    onEdit({ id: editingId, name: editName.trim(), price: p })
    setEditingId(null)
    setError('')
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Header */}
      <div className="w-full bg-junina-brown text-white">
        <div className="pt-5 pb-2 px-4 flex flex-col items-center">
          <Bandeirinhas />
          <div className="mt-3 flex w-full max-w-2xl items-center justify-between">
            <div>
              <h1 className="text-lg font-bold">⚙ Painel Admin</h1>
              <p className="text-amber-300 text-xs">Gerenciamento de cardápio</p>
            </div>
            <button
              onClick={onBack}
              className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
            >
              ← Voltar ao Caixa
            </button>
          </div>
        </div>
        <p className="text-center text-amber-300 text-xs py-1.5 bg-junina-brown/60">
          Logado como <strong>{user.name}</strong> (Admin)
        </p>
      </div>

      <div className="w-full max-w-2xl mx-auto px-3 py-5 flex flex-col gap-4">

        {/* Adicionar produto */}
        <div className="bg-white rounded-2xl shadow p-4 flex flex-col gap-3">
          <h2 className="font-bold text-junina-brown text-base uppercase tracking-wide">
            Adicionar Produto
          </h2>

          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              placeholder="Nome do produto"
              value={name}
              onChange={e => { setName(e.target.value); setError('') }}
              className="flex-1 border-2 border-amber-300 rounded-xl px-3 py-3 text-gray-800 bg-amber-50 focus:outline-none focus:border-junina-orange text-base"
            />
            <input
              type="text"
              inputMode="decimal"
              placeholder="Preço (ex: 5,00)"
              value={price}
              onChange={e => { setPrice(e.target.value); setError('') }}
              className="w-full sm:w-36 border-2 border-amber-300 rounded-xl px-3 py-3 text-gray-800 bg-amber-50 focus:outline-none focus:border-junina-orange text-base"
            />
            <button
              onClick={handleAdd}
              className="bg-green-600 hover:bg-green-700 text-white font-bold px-5 py-3 rounded-xl active:scale-95 transition-all shadow"
            >
              + Adicionar
            </button>
          </div>

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
        </div>

        {/* Lista de produtos */}
        <div className="bg-white rounded-2xl shadow flex flex-col">
          <div className="px-4 pt-4 pb-2 border-b">
            <h2 className="font-bold text-junina-brown text-base uppercase tracking-wide">
              Cardápio atual
            </h2>
          </div>

          {products.length === 0 ? (
            <p className="text-center text-gray-400 py-10 text-sm">Nenhum produto cadastrado.</p>
          ) : (
            <ul className="divide-y">
              {products.map((product, i) => (
                <li key={product.id} className={`px-4 py-3 flex items-center gap-3 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  {editingId === product.id ? (
                    <>
                      <input
                        type="text"
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        className="flex-1 border-2 border-blue-400 rounded-lg px-2 py-1.5 text-gray-800 text-sm focus:outline-none"
                      />
                      <input
                        type="text"
                        inputMode="decimal"
                        value={editPrice}
                        onChange={e => setEditPrice(e.target.value)}
                        className="w-24 border-2 border-blue-400 rounded-lg px-2 py-1.5 text-gray-800 text-sm focus:outline-none"
                      />
                      <button
                        onClick={handleSaveEdit}
                        className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
                      >
                        Salvar
                      </button>
                      <button
                        onClick={() => { setEditingId(null); setError('') }}
                        className="bg-gray-200 text-gray-600 text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
                      >
                        Cancelar
                      </button>
                    </>
                  ) : (
                    <>
                      <span className="flex-1 font-semibold text-gray-800">{product.name}</span>
                      <span className="text-junina-orange font-bold text-sm">{fmt(product.price)}</span>
                      <button
                        onClick={() => startEdit(product)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-100 hover:bg-blue-200 text-blue-600 active:scale-95 transition-all text-base"
                        title="Editar"
                      >
                        ✏
                      </button>
                      <button
                        onClick={() => onDelete(product.id)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-100 hover:bg-red-200 text-red-600 active:scale-95 transition-all text-base"
                        title="Excluir"
                      >
                        🗑
                      </button>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
