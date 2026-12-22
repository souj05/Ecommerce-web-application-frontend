import {money} from '../utils/money'
export default function Orders({orders,cancel}){
  return <><h2>My orders</h2>{!orders.length&&<p>No orders yet.</p>}
        {orders.map(o=><div className="row" key={o._id}><span><b>{o.status}</b> <small>{new Date(o.createdAt).toLocaleDateString()}</small><br/>
          <small>{o.items.map(i=>`${i.qty} × ${i.name}`).join(', ')}</small></span>
          <span><b>{money(o.total)}</b> {o.status==='placed'&&<button className="ghost" onClick={()=>cancel(o._id)}>Cancel order</button>}</span></div>)}</>
}
