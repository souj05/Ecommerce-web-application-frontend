import useStore from './hooks/useStore'
import Header from './components/Header'
import Products from './pages/Products'
import Login from './pages/Login'
import Cart from './pages/Cart'
import Orders from './pages/Orders'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'

export default function App(){
  const s=useStore()
  return <>
    <Header {...s}/>
    <main>
      {s.msg&&<div className="msg" role="alert">{s.msg}</div>}
      {s.view==='shop'&&<Products {...s}/>}
      {s.view==='product'&&<ProductDetail {...s}/>}
      {s.view==='checkout'&&<Checkout {...s}/>}
      {s.view==='login'&&<Login {...s}/>}
      {s.view==='cart'&&<Cart {...s}/>}
      {s.view==='orders'&&<Orders {...s}/>}
    </main></>
}
