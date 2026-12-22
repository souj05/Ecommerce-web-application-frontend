import {money} from '../utils/money'
export default function ProductCard({p,add}){
  return <div className="card">
          <div className="e">{p.emoji}</div><h3>{p.name}</h3><small>{p.description}</small>
          <p><b>{money(p.price)}</b> <small>{p.stock?`${p.stock} in stock`:'Sold out'}</small></p>
          <button disabled={!p.stock} onClick={()=>add(p._id)}>Add to cart</button></div>
}
