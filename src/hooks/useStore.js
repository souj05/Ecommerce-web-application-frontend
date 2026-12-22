import {useEffect,useState} from 'react'
import {api} from '../api/client'

export default function useStore(){
  const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('user'))}catch{return null}})
  const [view,setView]=useState('shop')
  const [products,setProducts]=useState([]),[q,setQ]=useState('')
  const [cart,setCart]=useState([]),[orders,setOrders]=useState([]),[msg,setMsg]=useState('')
  const run=async fn=>{try{setMsg('');await fn()}catch(e){setMsg(e.message)}}
  const loadProducts=()=>run(async()=>setProducts(await api('/products?q='+encodeURIComponent(q))))
  const loadOrders=async()=>setOrders(await api('/orders'))
  useEffect(()=>{loadProducts()},[q])
  useEffect(()=>{if(user)run(async()=>{setCart(await api('/cart'));await loadOrders()})},[user])

  const login=form=>run(async()=>{
    const d=await api(form.register?'/auth/register':'/auth/login','POST',form)
    localStorage.setItem('token',d.token);localStorage.setItem('user',JSON.stringify(d.user));setUser(d.user);setView('shop')})
  const logout=()=>{localStorage.clear();setUser(null);setCart([]);setOrders([]);setView('shop')}
  const add=(id,qty=1)=>{
    if(!user){setView('login');return}
    run(async()=>setCart(await api('/cart','POST',{productId:id,qty})))}
  const total=cart.reduce((s,c)=>s+c.product.price*c.qty,0)
  const checkout=()=>run(async()=>{await api('/orders','POST');setCart([]);await loadOrders();await loadProducts();setView('orders')})
  const cancel=id=>run(async()=>{await api(`/orders/${id}/cancel`,'PATCH');await loadOrders();await loadProducts()})
  const go=v=>{setMsg('');setView(v)}
  return {user,view,go,products,q,setQ,cart,orders,msg,login,logout,add,total,checkout,cancel}
}
