import {money} from '../utils/money'
export default function Cart({cart,add,total,checkout}){
  return <><h2>Your cart</h2>{!cart.length&&<p>Your cart is empty. Add something from Products.</p>}
        {cart.map(c=><div className="row" key={c.product._id}><span>{c.product.emoji} {c.product.name}<br/><small>{money(c.product.price)} each</small></span>
          <span><button className="ghost" aria-label="Remove one" onClick={()=>add(c.product._id,-1)}>−</button> {c.qty} <button className="ghost" aria-label="Add one" onClick={()=>add(c.product._id,1)}>+</button></span>
          <b>{money(c.product.price*c.qty)}</b></div>)}
        {!!cart.length&&<p><b>Total: {money(total)}</b> <button onClick={checkout}>Place order</button></p>}</>
}
