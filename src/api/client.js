const BASE=(import.meta.env.VITE_API_URL||'').replace(/\/+$/,'')
export const api=async(path,method='GET',body)=>{
  const t=localStorage.getItem('token')
  const r=await fetch(BASE+'/api'+path,{method,headers:{'Content-Type':'application/json',...(t&&{Authorization:'Bearer '+t})},body:body&&JSON.stringify(body)})
  if(!r.headers.get('content-type')?.includes('application/json'))
    throw new Error(`The API did not return JSON (status ${r.status}). Check VITE_API_URL and that the backend is running.`)
  const d=await r.json()
  if(!r.ok)throw new Error(d.error||'Request failed')
  return d
}
