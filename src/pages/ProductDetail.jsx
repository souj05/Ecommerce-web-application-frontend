import {useEffect,useState} from 'react'
import {api} from '../api/client'
import {money} from '../utils/money'

export default function ProductDetail({productId,add,go}){
  const [p,setP]=useState(null),[error,setError]=useState('')
  useEffect(()=>{api('/products/'+productId).then(setP).catch(e=>setError(e.message))},[productId])
  if(!p)return <p>{error||'Loading…'}</p>
  return <><button className="ghost" onClick={()=>go('shop')}>← Back to products</button>
    <div className="detail"><img src={p.image} alt={p.name}/>
      <div><h2>{p.name}</h2><p>{p.description}</p><h3>{money(p.price)}</h3><p>{p.stock?`${p.stock} in stock`:'Sold out'}</p>
        <button disabled={!p.stock} onClick={()=>add(p._id)}>Add to cart</button> <button className="ghost" onClick={()=>go('cart')}>View cart</button></div></div></>
}
