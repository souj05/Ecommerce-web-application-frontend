import {money} from '../utils/money'
export default function ProductCard({p,add,open}){
  return <div className="card">
    <button className="link" onClick={()=>open(p._id)}><img src={p.image} alt={p.name}/><h3>{p.name}</h3></button>
    <small>{p.description}</small>
    <p className="price"><b>{money(p.price)}</b> <small>{p.stock?`${p.stock} in stock`:'Sold out'}</small></p>
    <button disabled={!p.stock} onClick={()=>add(p._id)}>Add to cart</button></div>
}
