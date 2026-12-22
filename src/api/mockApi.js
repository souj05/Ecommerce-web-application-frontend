const seed=[['Mechanical keyboard',89,'Tactile switches, USB-C','⌨️'],['Wireless mouse',29,'Quiet clicks, 12-month battery','🖱️'],['Laptop stand',35,'Folds flat, aluminium','💻'],['Desk lamp',24,'Dimmable warm light','💡'],['Notebook set',12,'Three dotted A5 notebooks','📓'],['Water bottle',18,'Steel, keeps cold 24 hours','🧴'],['Headphones',59,'Over-ear, wired and Bluetooth','🎧'],['Backpack',45,'Fits a 15-inch laptop','🎒']]
const load=()=>{try{const d=JSON.parse(localStorage.getItem('mockdb'));if(d)return d}catch{}return{users:[],orders:[],products:seed.map(([name,price,description,emoji],i)=>({_id:'p'+i,name,price,description,emoji,stock:20}))}}
export const api=async(path,method='GET',body={})=>{
  const d=load(),[p,qs='']=path.split('?'),save=()=>localStorage.setItem('mockdb',JSON.stringify(d))
  const me=d.users.find(u=>u.email===localStorage.getItem('token'))
  const need=()=>{if(!me)throw new Error('Please log in');return me}
  const cartOf=u=>u.cart.map(c=>({product:d.products.find(x=>x._id===c.product),qty:c.qty}))
  if(p==='/products'){const q=(new URLSearchParams(qs).get('q')||'').toLowerCase();return d.products.filter(x=>x.name.toLowerCase().includes(q))}
  if(p==='/auth/register'){
    if(!body.name||!body.email||(body.password||'').length<6)throw new Error('Enter a name, an email and a password of 6+ characters')
    if(d.users.some(u=>u.email===body.email.toLowerCase()))throw new Error('That email is already registered')
    d.users.push({name:body.name,email:body.email.toLowerCase(),password:body.password,cart:[]});save()
    return{token:body.email.toLowerCase(),user:{name:body.name,email:body.email.toLowerCase()}}}
  if(p==='/auth/login'){
    const u=d.users.find(x=>x.email===(body.email||'').toLowerCase()&&x.password===body.password)
    if(!u)throw new Error('Wrong email or password');return{token:u.email,user:{name:u.name,email:u.email}}}
  if(p==='/cart'&&method==='GET')return cartOf(need())
  if(p==='/cart'){const u=need(),l=u.cart.find(c=>c.product===body.productId),q=Number(body.qty)||1
    if(l)l.qty+=q;else u.cart.push({product:body.productId,qty:q})
    u.cart=u.cart.filter(c=>c.qty>0);save();return cartOf(u)}
  if(p==='/orders'&&method==='POST'){
    const u=need(),lines=cartOf(u);if(!lines.length)throw new Error('Your cart is empty')
    for(const c of lines)if(c.product.stock<c.qty)throw new Error(`Only ${c.product.stock} of ${c.product.name} left`)
    lines.forEach(c=>c.product.stock-=c.qty)
    const items=lines.map(c=>({product:c.product._id,name:c.product.name,price:c.product.price,qty:c.qty}))
    const o={_id:'o'+Date.now(),user:u.email,items,total:items.reduce((s,i)=>s+i.price*i.qty,0),status:'placed',createdAt:new Date().toISOString()}
    d.orders.push(o);u.cart=[];save();return o}
  if(p==='/orders')return d.orders.filter(o=>o.user===need().email).reverse()
  const m=p.match(/^\/orders\/(.+)\/cancel$/)
  if(m){const o=d.orders.find(x=>x._id===m[1]&&x.user===need().email)
    if(!o)throw new Error('Order not found');if(o.status!=='placed')throw new Error('Only placed orders can be cancelled')
    o.items.forEach(i=>{d.products.find(x=>x._id===i.product).stock+=i.qty});o.status='cancelled';save();return o}
  throw new Error('Not found')}
