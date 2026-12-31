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
  const [productId,setProductId]=useState(null)
  const open=id=>{setProductId(id);go('product')}
  const paid=async()=>{setCart([]);await loadOrders();await loadProducts();go('orders')}
  const pay=address=>run(async()=>{
    const o=await api('/checkout','POST',address)
    if(!window.Razorpay)throw new Error('The payment window did not load. Refresh and try again.')
    new window.Razorpay({key:o.key,order_id:o.razorpayOrderId,amount:o.amount,currency:'INR',name:'E-commerce Web Application',
      prefill:{name:address.name,contact:address.phone},
      handler:r=>run(async()=>{await api('/checkout/verify','POST',{orderId:o.orderId,paymentId:r.razorpay_payment_id,signature:r.razorpay_signature});await paid()})
    }).open()})
  const cancel=id=>run(async()=>{await api(`/orders/${id}/cancel`,'PATCH');await loadOrders();await loadProducts()})
  const go=v=>{setMsg('');setView(v)}
  return {user,view,go,products,q,setQ,cart,orders,msg,login,logout,add,total,pay,cancel,open,productId}
}
