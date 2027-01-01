import React,{useState,useEffect,useCallback} from 'react';
import {Routes,Route,Link,useLocation,useNavigate} from 'react-router-dom';
import {Search,ShoppingBag,CheckCircle2,ArrowRight,X} from 'lucide-react';
import {api} from './api.js';
import { sampleProducts,price } from '../../shared/catalog.js';
import {Header,Footer,Modal,SamplePreview,Button} from './components/StoreUI.jsx';
import {Admissions,Access} from './pages/Services.jsx';
import Home from './pages/Home.jsx';
import Catalog from './pages/Catalog.jsx';
import Product from './pages/Product.jsx';
import Cart,{CartItems} from './pages/Cart.jsx';
import {AuthPage,AccountPage} from './pages/Account.jsx';
import Admin from './pages/Admin.jsx';
import Info from './pages/Info.jsx';
function initialCart(){try{const ids=JSON.parse(localStorage.getItem('nios-cart-v1')||'[]');return Array.isArray(ids)?[...new Set(ids)].filter(x=>Number.isSafeInteger(x)&&x>0).slice(0,30):[]}catch{return []}}
function ScrollManager(){const {pathname,hash}=useLocation();useEffect(()=>{if(hash){requestAnimationFrame(()=>document.getElementById(hash.slice(1))?.scrollIntoView({block:'start'}));}else window.scrollTo({top:0,behavior:'instant'});},[pathname,hash]);return null}
export default function App(){
 const [ready,setReady]=useState(false);
 const [products,setProducts]=useState(sampleProducts),[demo,setDemo]=useState(true),[offline,setOffline]=useState(false),[paymentsEnabled,setPaymentsEnabled]=useState(false),[paymentMode,setPaymentMode]=useState(null),[user,setUser]=useState(null),[cart,setCart]=useState(initialCart),[searchOpen,setSearchOpen]=useState(false),[cartOpen,setCartOpen]=useState(false),[search,setSearch]=useState(''),[preview,setPreview]=useState(null),[toast,setToast]=useState('');
 const navigate=useNavigate();
 const refresh=useCallback(async()=>{try{const r=await api('/products');setProducts(r.products);setCart(ids=>ids.filter(id=>r.products.some(p=>p.id===id)));setDemo(r.demo);setPaymentsEnabled(r.paymentsEnabled);setPaymentMode(r.paymentMode);setOffline(false)}catch{setOffline(true);setPaymentsEnabled(false)}},[]);
 useEffect(()=>{Promise.all([refresh(),api('/auth/me').then(r=>setUser(r.user)).catch(()=>setToast('Could not restore session.'))]).finally(()=>setReady(true));},[refresh]);
 useEffect(()=>{try{localStorage.setItem('nios-cart-v1',JSON.stringify(cart))}catch{}},[cart]);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3200);return()=>clearTimeout(t)},[toast]);
 const add=p=>{if(cart.includes(p.id)){setCartOpen(true);return;}if(cart.length>=30){setToast('Cart limit reached.');return;}setCart(a=>a.includes(p.id)?a:[...a,p.id]);setToast('Added to your study bag');};
 const remove=id=>setCart(a=>a.filter(i=>i!==id));
 const items=cart.map(id=>products.find(p=>p.id===id&&p.active)).filter(Boolean);
 const total=items.reduce((a,p)=>a+p.pricePaise,0);
 const searchResults=search.trim()?products.filter(p=>[p.title,p.subtitle,p.subject,p.subjectCode,p.category,'class '+p.classLevel].join(' ').toLowerCase().includes(search.trim().toLowerCase())).slice(0,5):[];
 const searchSubmit=e=>{e.preventDefault();setSearchOpen(false);navigate('/explore?q='+encodeURIComponent(search.trim()));};
 const storeProps={products,cart,onAdd:add,onPreview:setPreview};
 if(!ready)return <main className="section container" role="status">Loading study resources…</main>;
 return <><ScrollManager/><div className="top-strip"><span>✳</span> <span className="strip-copy">Independent NIOS resources</span><span className="strip-divider">·</span><span className="strip-classes">Class 10 & 12</span> {demo&&<span className="strip-demo">DEMO STORE</span>}</div><Header cartCount={items.length} user={user} onSearch={()=>setSearchOpen(true)} onCart={()=>setCartOpen(true)}/>{offline&&<div className="offline-banner">API unavailable. Browsing sample resources only. Account and checkout require the backend.</div>}<Routes><Route path="/access" element={<Access/>}/><Route path="/admission" element={<Admissions user={user} demo={demo}/>}/>
 <Route path="/" element={<Home {...storeProps}/>}/><Route path="/explore" element={<Catalog {...storeProps}/>}/><Route path="/class-10" element={<Catalog {...storeProps} classLevel={10}/>}/><Route path="/class-12" element={<Catalog {...storeProps} classLevel={12}/>}/><Route path="/product/:slug" element={<Product {...storeProps}/>}/><Route path="/cart" element={<Cart items={items} remove={remove} clear={()=>setCart([])} user={user} demo={demo&&!offline} paymentsEnabled={paymentsEnabled} paymentMode={paymentMode}/>}/><Route path="/sign-in" element={<AuthPage user={user} onUser={setUser} demo={demo&&!offline}/>}/><Route path="/account" element={<AccountPage user={user} onUser={setUser} demo={demo}/>}/><Route path="/admin" element={<Admin user={user} demo={demo} onRefresh={refresh}/>}/>{['about','help','privacy','terms'].map(page=><Route key={page} path={'/'+page} element={<Info page={page}/>}/>)}<Route path="*" element={<main className="container empty"><h1>Page not found</h1><Button to="/">Back home</Button></main>}/>
 </Routes><Footer/><Modal open={searchOpen} onClose={()=>setSearchOpen(false)} title="Find a resource"><form className="modal-search" onSubmit={searchSubmit}><label className="search-box"><Search size={21}/><input autoFocus placeholder="Subject, class, resource..." value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search resources"/></label><Button type="submit">Search</Button></form>{search.trim()&&<div className="search-results">{searchResults.length?searchResults.map(p=><Link to={'/product/'+p.slug} key={p.id} onClick={()=>setSearchOpen(false)}><span>{p.title} — {p.subtitle}<small>Class {p.classLevel}</small></span><ArrowRight size={17}/></Link>):<p>No results. Try a different subject.</p>}</div>}</Modal><Modal open={cartOpen} onClose={()=>setCartOpen(false)} title={'Your cart ('+items.length+')'}>{items.length?<><CartItems items={items} remove={remove}/><div className="summary-row total"><span>Total</span><strong>{price(total)}</strong></div><Link className="button primary full" to="/cart" onClick={()=>setCartOpen(false)}>View cart <ArrowRight size={18}/></Link></>:<div className="empty compact"><ShoppingBag size={40}/><h3>Your cart is empty</h3><Link className="button primary" to="/explore" onClick={()=>setCartOpen(false)}>Explore resources</Link></div>}</Modal><SamplePreview product={preview} onClose={()=>setPreview(null)}/>{toast&&<div role="status" className="toast"><CheckCircle2 size={20}/>{toast}<button aria-label="Dismiss notification" onClick={()=>setToast('')}><X size={16}/></button></div>}</>;
}
