export default function Header({user,view,go,cart,logout}){
  const tab=(v,label)=><button className={view===v?'on':''} onClick={()=>go(v)}>{label}</button>

  return <header><b>E-commerce Web Application</b>{tab('shop','Products')}
      {user?<>{tab('cart',`Cart (${cart.reduce((s,c)=>s+c.qty,0)})`)}{tab('orders','My orders')}<span>{user.name}</span><button onClick={logout}>Log out</button></>:tab('login','Log in')}
    </header>
}
