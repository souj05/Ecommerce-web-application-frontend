import {money} from '../utils/money'

const fields=[['name','Full name'],['phone','Phone (10 digits)','[0-9]{10}'],['line','Address'],['city','City'],['pincode','PIN code','[0-9]{6}']]

export default function Checkout({cart,total,pay,go}){
  if(!cart.length)return <p>Your cart is empty.</p>
  const submit=e=>{e.preventDefault();pay(Object.fromEntries(new FormData(e.target)))}
  return <><h2>Checkout</h2>
    <ul>{cart.map(c=><li key={c.product._id}>{c.qty} × {c.product.name}: {money(c.product.price*c.qty)}</li>)}</ul>
    <p><b>Total: {money(total)}</b></p>
    <form onSubmit={submit}>{fields.map(([n,label,pattern])=><label key={n}>{label}<input name={n} pattern={pattern} required/></label>)}
      <button>Pay {money(total)}</button><button type="button" className="ghost" onClick={()=>go('cart')}>Back to cart</button></form></>
}
