import ProductCard from '../components/ProductCard'
export default function Products({products,q,setQ,add,open}){
  return <><input placeholder="Search products" aria-label="Search products" value={q} onChange={e=>setQ(e.target.value)}/>
        <div className="grid">{products.map(p=><ProductCard key={p._id} p={p} add={add} open={open}/>)}</div>
        {!products.length&&<p>No products match your search.</p>}</>
}
