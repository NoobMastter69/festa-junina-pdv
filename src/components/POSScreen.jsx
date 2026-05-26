import { useState } from 'react'
import Bandeirinhas from './Bandeirinhas'
import PixIcon from './PixIcon'

const fmt = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

function Header({ user, totalDinheiro, totalPix, onLogout, onAdmin }) {
  return (
    <div className="w-full bg-junina-brown text-white">
      <div className="pt-5 pb-2 px-4 flex flex-col items-center">
        <Bandeirinhas />
        <div className="mt-3 flex w-full max-w-3xl items-start justify-between lg:max-w-none lg:grid lg:grid-cols-3 lg:items-center">
          {/* Esquerda: título no mobile, só subtítulo no desktop */}
          <div>
            <h1 className="text-lg font-bold leading-tight lg:hidden">LOG DE VENDAS</h1>
            <p className="text-amber-300 text-xs">IFSP Itapetininga • 2º Info</p>
          </div>
          {/* Centro: só aparece no desktop */}
          <h1 className="hidden lg:block text-lg font-bold leading-tight text-center">LOG DE VENDAS</h1>
          {/* Direita: botões */}
          <div className="flex gap-2 lg:justify-end">
            {user.isAdmin && (
              <button
                onClick={onAdmin}
                className="bg-amber-400 hover:bg-amber-300 text-junina-brown text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
              >
                ⚙ Admin
              </button>
            )}
            <button
              onClick={onLogout}
              className="bg-white/20 hover:bg-white/30 text-white text-xs font-bold px-3 py-1.5 rounded-lg active:scale-95 transition-all"
            >
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* Faturamento */}
      <div className="bg-junina-orange/80 px-4 py-3 mt-1">
        <div className="max-w-3xl mx-auto lg:max-w-none lg:mx-0">
          <p className="text-amber-200 text-xs font-semibold uppercase tracking-wider">Faturamento Total</p>
          <p className="text-3xl font-extrabold leading-none mt-0.5">{fmt(totalDinheiro + totalPix)}</p>
          <div className="flex gap-4 mt-1.5 text-sm">
            <span>💵 Dinheiro: <strong>{fmt(totalDinheiro)}</strong></span>
            <span className="flex items-center gap-1"><PixIcon size={14} inverted={true} /> PIX: <strong>{fmt(totalPix)}</strong></span>
          </div>
        </div>
      </div>

      <p className="text-center text-amber-300 text-xs py-1.5 bg-junina-brown/60">
        Olá, <strong>{user.name}</strong> 👋
      </p>
    </div>
  )
}

function SaleForm({ products, onRegister }) {
  const [productId, setProductId] = useState(products[0]?.id ?? '')
  const [qty, setQty] = useState(1)
  const [payment, setPayment] = useState('Dinheiro')

  const product = products.find(p => p.id === Number(productId))
  const total = product ? product.price * qty : 0

  function changeQty(delta) {
    setQty(q => Math.max(1, q + delta))
  }

  function submit() {
    if (!product) return
    onRegister({ product, qty, payment, total })
    setQty(1)
    setPayment('Dinheiro')
  }

  return (
    <div className="bg-white rounded-2xl shadow p-4 flex flex-col gap-4">
      <h2 className="font-bold text-junina-brown text-base uppercase tracking-wide">
        Registrar Nova Venda
      </h2>

      {/* Produto */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Produto</label>
        <select
          value={productId}
          onChange={e => setProductId(e.target.value)}
          className="w-full border-2 border-amber-300 rounded-xl px-3 py-3 text-gray-800 font-semibold bg-amber-50 focus:outline-none focus:border-junina-orange text-base"
        >
          {products.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} ({fmt(p.price)})
            </option>
          ))}
        </select>
      </div>

      {/* Quantidade */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Quantidade</label>
        <div className="flex items-center gap-3">
          <button
            onClick={() => changeQty(-1)}
            className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-2xl font-bold text-gray-600 transition-all"
          >−</button>
          <span className="text-2xl font-extrabold text-gray-800 min-w-[2rem] text-center">{qty}</span>
          <button
            onClick={() => changeQty(1)}
            className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 active:scale-95 text-2xl font-bold text-gray-600 transition-all"
          >+</button>
        </div>
      </div>

      {/* Pagamento */}
      <div>
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">Forma de Pagamento</label>
        <div className="flex gap-3">
          {['Dinheiro', 'PIX'].map(method => {
            const isPix = method === 'PIX'
            const active = payment === method
            return (
              <button
                key={method}
                onClick={() => setPayment(method)}
                className={`flex-1 py-3 rounded-xl font-bold text-base border-2 transition-all active:scale-95 flex items-center justify-center gap-2
                  ${active
                    ? isPix
                      ? 'bg-[#32BCAD] border-[#32BCAD] text-white shadow-md'
                      : 'bg-green-600 border-green-600 text-white shadow-md'
                    : 'bg-white border-gray-300 text-gray-600 hover:border-gray-400'}`}
              >
                {isPix
                  ? <><PixIcon size={20} inverted={active} /> PIX</>
                  : '💵 Dinheiro'}
              </button>
            )
          })}
        </div>
      </div>

      {/* Total + botão */}
      <div className="border-t pt-3 flex items-center justify-between gap-3">
        <div className="shrink-0">
          <p className="text-xs text-gray-500 uppercase tracking-wider">Total</p>
          <p className="text-2xl font-extrabold text-junina-orange">{fmt(total)}</p>
        </div>
        <button
          onClick={submit}
          disabled={!product}
          className="flex-1 bg-junina-orange hover:bg-orange-700 disabled:bg-gray-300 text-white font-bold px-4 py-2.5 rounded-xl text-sm active:scale-95 transition-all shadow"
        >
          ✓ Registrar Venda
        </button>
      </div>
    </div>
  )
}

function SalesLog({ sales, onDelete }) {
  return (
    <div className="bg-white rounded-2xl shadow flex flex-col">
      <div className="px-4 pt-4 pb-2 border-b">
        <h2 className="font-bold text-junina-brown text-base uppercase tracking-wide">
          Log de Vendas Recentes
        </h2>
      </div>

      {sales.length === 0 ? (
        <p className="text-center text-gray-400 py-10 text-sm">Nenhuma venda registrada ainda.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-3 py-2 text-left">Hora</th>
                <th className="px-3 py-2 text-left">Produto</th>
                <th className="px-3 py-2 text-center">Qtd</th>
                <th className="px-3 py-2 text-left">Pagam.</th>
                <th className="px-3 py-2 text-left">Vendedor</th>
                <th className="px-3 py-2 text-right">Total</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {[...sales].reverse().map((sale, i) => (
                <tr key={sale.id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-3 py-2 text-gray-500 whitespace-nowrap">{sale.time}</td>
                  <td className="px-3 py-2 font-medium text-gray-800 whitespace-nowrap">{sale.productName}</td>
                  <td className="px-3 py-2 text-center text-gray-700">{sale.qty}</td>
                  <td className="px-3 py-2">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1
                      ${sale.payment === 'PIX' ? 'bg-teal-100 text-teal-700' : 'bg-green-100 text-green-700'}`}>
                      {sale.payment === 'PIX'
                        ? <><PixIcon size={11} /> PIX</>
                        : '💵 Dinheiro'}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-gray-500 text-xs whitespace-nowrap">{sale.seller}</td>
                  <td className="px-3 py-2 text-right font-bold text-gray-800 whitespace-nowrap">{fmt(sale.total)}</td>
                  <td className="px-3 py-2">
                    <button
                      onClick={() => onDelete(sale.id)}
                      className="w-7 h-7 flex items-center justify-center rounded-lg bg-red-100 hover:bg-red-200 text-red-600 active:scale-95 transition-all"
                      title="Cancelar venda"
                    >
                      🗑
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default function POSScreen({ user, products, sales, onRegister, onDelete, onLogout, onAdmin }) {
  const totalDinheiro = sales.filter(s => s.payment === 'Dinheiro').reduce((a, s) => a + s.total, 0)
  const totalPix      = sales.filter(s => s.payment === 'PIX').reduce((a, s) => a + s.total, 0)

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Header
        user={user}
        totalDinheiro={totalDinheiro}
        totalPix={totalPix}
        onLogout={onLogout}
        onAdmin={onAdmin}
      />

      {/* Conteúdo principal — 1 col mobile / 2 col desktop */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-3 py-4 grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-4">
        <SaleForm products={products} onRegister={onRegister} />
        <SalesLog sales={sales} onDelete={onDelete} />
      </div>
    </div>
  )
}
