import {useEffect,useState} from 'react'
import {api} from './api'
const money=n=>'$'+n.toFixed(2)

export default function App(){
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('user'))}catch{return null}})
  const [view,setView]=useState('shop'),[products,setProducts]=useState([]),[q,setQ]=useState('')
  const [cart,setCart]=useState([]),[orders,setOrders]=useState([]),[msg,setMsg]=useState('')
  const [form,setForm]=useState({name:'',email:'',password:'',register:false})
  const run=async fn=>{try{setMsg('');await fn()}catch(e){setMsg(e.message)}}
  const loadProducts=()=>run(async()=>setProducts(await api('/products?q='+encodeURIComponent(q))))
  const loadOrders=async()=>setOrders(await api('/orders'))
  useEffect(()=>{loadProducts()},[q])
  useEffect(()=>{if(user)run(async()=>{setCart(await api('/cart'));await loadOrders()})},[user])

  const submit=e=>{e.preventDefault();run(async()=>{
    const d=await api(form.register?'/auth/register':'/auth/login','POST',form)
    localStorage.setItem('token',d.token);localStorage.setItem('user',JSON.stringify(d.user));setUser(d.user);setView('shop')})}
  const logout=()=>{localStorage.clear();setUser(null);setCart([]);setOrders([]);setView('shop')}
  const add=(id,qty=1)=>{
    if(!user){setView('login');return}
    run(async()=>setCart(await api('/cart','POST',{productId:id,qty})))}
  const total=cart.reduce((s,c)=>s+c.product.price*c.qty,0)
  const checkout=()=>run(async()=>{await api('/orders','POST');setCart([]);await loadOrders();await loadProducts();setView('orders')})
  const cancel=id=>run(async()=>{await api(`/orders/${id}/cancel`,'PATCH');await loadOrders();await loadProducts()})
  const tab=(v,label)=><button className={view===v?'on':''} onClick={()=>{setMsg('');setView(v)}}>{label}</button>

  return <>
    <header><b>E-commerce Web Application</b>{tab('shop','Products')}
      {user?<>{tab('cart',`Cart (${cart.reduce((s,c)=>s+c.qty,0)})`)}{tab('orders','My orders')}<span>{user.name}</span><button onClick={logout}>Log out</button></>:tab('login','Log in')}
    </header>
    <main>
      {import.meta.env.VITE_DEMO&&<p className="msg">Demo mode: data is saved in your browser only. The real app uses the Node.js and MongoDB API.</p>}
      {msg&&<div className="msg" role="alert">{msg}</div>}
      {view==='shop'&&<><input placeholder="Search products" aria-label="Search products" value={q} onChange={e=>setQ(e.target.value)}/>
        <div className="grid">{products.map(p=><div className="card" key={p._id}>
          <div className="e">{p.emoji}</div><h3>{p.name}</h3><small>{p.description}</small>
          <p><b>{money(p.price)}</b> <small>{p.stock?`${p.stock} in stock`:'Sold out'}</small></p>
          <button disabled={!p.stock} onClick={()=>add(p._id)}>Add to cart</button></div>)}</div>
        {!products.length&&<p>No products match your search.</p>}</>}
      {view==='login'&&<form onSubmit={submit}><h2>{form.register?'Create account':'Log in'}</h2>
        {form.register&&<input placeholder="Name" aria-label="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}
        <input type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password (6+ characters)" aria-label="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <button>{form.register?'Create account':'Log in'}</button>
        <button type="button" className="ghost" onClick={()=>setForm({...form,register:!form.register})}>{form.register?'I already have an account':'Create a new account'}</button></form>}
      {view==='cart'&&<><h2>Your cart</h2>{!cart.length&&<p>Your cart is empty. Add something from Products.</p>}
        {cart.map(c=><div className="row" key={c.product._id}><span>{c.product.emoji} {c.product.name}<br/><small>{money(c.product.price)} each</small></span>
          <span><button className="ghost" aria-label="Remove one" onClick={()=>add(c.product._id,-1)}>−</button> {c.qty} <button className="ghost" aria-label="Add one" onClick={()=>add(c.product._id,1)}>+</button></span>
          <b>{money(c.product.price*c.qty)}</b></div>)}
        {!!cart.length&&<p><b>Total: {money(total)}</b> <button onClick={checkout}>Place order</button></p>}</>}
      {view==='orders'&&<><h2>My orders</h2>{!orders.length&&<p>No orders yet.</p>}
        {orders.map(o=><div className="row" key={o._id}><span><b>{o.status}</b> <small>{new Date(o.createdAt).toLocaleDateString()}</small><br/>
          <small>{o.items.map(i=>`${i.qty} × ${i.name}`).join(', ')}</small></span>
          <span><b>{money(o.total)}</b> {o.status==='placed'&&<button className="ghost" onClick={()=>cancel(o._id)}>Cancel order</button>}</span></div>)}</>}
    </main></>
}
