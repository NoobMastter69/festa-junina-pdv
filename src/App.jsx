import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { INITIAL_PRODUCTS } from './data/initialData'
import LoginScreen from './components/LoginScreen'
import POSScreen from './components/POSScreen'
import AdminPanel from './components/AdminPanel'

function nowTime() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
}

function nextId(list) {
  return list.length === 0 ? 1 : Math.max(...list.map(i => i.id)) + 1
}

export default function App() {
  const [currentUser, setCurrentUser] = useLocalStorage('fj_session', null)
  const [screen, setScreen] = useState(() => {
    try { return JSON.parse(localStorage.getItem('fj_session')) ? 'pos' : 'login' } catch { return 'login' }
  })

  const [products, setProducts] = useLocalStorage('fj_products', INITIAL_PRODUCTS)
  const [sales, setSales]       = useLocalStorage('fj_sales', [])

  // --- Auth ---
  function handleLogin(user) {
    setCurrentUser(user)
    setScreen('pos')
  }

  function handleLogout() {
    setCurrentUser(null)
    localStorage.removeItem('fj_session')
    setScreen('login')
  }

  // --- Vendas ---
  function handleRegister({ product, qty, payment, total }) {
    const sale = {
      id: nextId(sales),
      time: nowTime(),
      productName: product.name,
      qty,
      payment,
      total,
      seller: currentUser.name,
    }
    setSales(prev => [...prev, sale])
  }

  function handleDeleteSale(id) {
    setSales(prev => prev.filter(s => s.id !== id))
  }

  // --- Produtos (admin) ---
  function handleAddProduct({ name, price }) {
    setProducts(prev => [...prev, { id: nextId(prev), name, price }])
  }

  function handleEditProduct({ id, name, price }) {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, name, price } : p))
  }

  function handleDeleteProduct(id) {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  // --- Guarda de rota admin ---
  function goToAdmin() {
    if (currentUser?.isAdmin) setScreen('admin')
  }

  if (screen === 'login') {
    return <LoginScreen onLogin={handleLogin} />
  }

  if (screen === 'admin' && currentUser?.isAdmin) {
    return (
      <AdminPanel
        user={currentUser}
        products={products}
        onAdd={handleAddProduct}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProduct}
        onBack={() => setScreen('pos')}
      />
    )
  }

  return (
    <POSScreen
      user={currentUser}
      products={products}
      sales={sales}
      onRegister={handleRegister}
      onDelete={handleDeleteSale}
      onLogout={handleLogout}
      onAdmin={goToAdmin}
    />
  )
}
