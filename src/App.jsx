import useStore from './hooks/useStore'
import Header from './components/Header'
import Products from './pages/Products'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Orders from './pages/Orders'

export default function App(){
  const s=useStore()
  return <>
    <Header {...s}/>
    <main>
      {import.meta.env.VITE_DEMO&&<p className="msg">Demo mode: data is saved in your browser only. The real app uses the Node.js and MongoDB API.</p>}
      {s.msg&&<div className="msg" role="alert">{s.msg}</div>}
      {s.view==='shop'&&<Products {...s}/>}
      {s.view==='login'&&<Login {...s}/>}
      {s.view==='cart'&&<Cart {...s}/>}
      {s.view==='orders'&&<Orders {...s}/>}
    </main></>
}
