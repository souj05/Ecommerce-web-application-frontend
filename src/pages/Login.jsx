import {useState} from 'react'

export default function Login({login}){
  const [form,setForm]=useState({name:'',email:'',password:'',register:false})
  const submit=e=>{e.preventDefault();login(form)}
  return <form onSubmit={submit}><h2>{form.register?'Create account':'Log in'}</h2>
        {form.register&&<input placeholder="Name" aria-label="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/>}
        <input type="email" placeholder="Email" aria-label="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/>
        <input type="password" placeholder="Password (6+ characters)" aria-label="Password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/>
        <button>{form.register?'Create account':'Log in'}</button>
        <button type="button" className="ghost" onClick={()=>setForm({...form,register:!form.register})}>{form.register?'I already have an account':'Create a new account'}</button></form>
}
