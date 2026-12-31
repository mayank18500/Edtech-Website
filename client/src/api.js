export async function api(path, options={}) {
  const {headers,...rest}=options;
  const res=await fetch('/api'+path,{credentials:'same-origin',...rest,headers:{'Content-Type':'application/json',...headers}});
  const data=await res.json().catch(()=>({error:'Unexpected server response'}));
  if(!res.ok) throw new Error(data.error||'Request failed');
  return data;
}
