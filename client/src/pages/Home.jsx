import React from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight,ArrowUpRight,BookOpen,Check,ChevronRight,FlaskConical,GraduationCap,FileText,LibraryBig,Search,ShieldCheck,ShoppingBag,Star,Target} from 'lucide-react';
import {categories, sampleProducts} from '../../../shared/catalog.js';
import {Book, Button, ProductCard, iconMap} from '../components/StoreUI.jsx';

export default function Home({products,cart,onAdd,onPreview}) {
 const picks=products.slice(0,4);
 return <main>
  <section className="hero"><div className="container hero-grid"><div className="hero-copy">
   <div className="tag hero-tag"><span className="tag-dot"></span> Made for independent NIOS learners</div>
   <h1>Study smarter.<br/><span>Go further.</span></h1>
   <p>All the study resources you need, in one happy place. Discover notes, TMA guides, practical files and revision resources for Class 10 & 12.</p>
   <div className="hero-actions"><Button to="/explore">Explore resources <ArrowRight size={20}/></Button><Button to="/#classes" variant="secondary">Find your class</Button></div>
   <div className="hero-benefits"><span><Check size={15}/> Clear previews</span><span><Check size={15}/> Organised resources</span><span><Check size={15}/> Upfront prices</span></div>
  </div><div className="hero-visual" aria-label="Illustrative gallery of study resources">
    <div className="hero-shape shape-lilac"/><div className="hero-shape shape-mint"/><div className="hero-shape shape-gold"/>
    <div className="visual-top"><span className="visual-pill"><span>●</span> LEARNING MADE SIMPLER</span><span className="visual-index">01 — 03</span></div>
    <div className="hero-books"><div className="hero-book-left"><Book product={sampleProducts[2]} hero/></div><div className="hero-book-right"><Book product={sampleProducts[1]} hero/></div><div className="hero-book-front"><Book product={sampleProducts[0]} hero/></div></div>
    <div className="visual-float"><span><FileText size={22}/></span><div><strong>Ready when you are</strong><small>Sample resource preview</small></div><Check size={18}/></div>
    <div className="visual-bottom"><span>✳</span> A little progress every day <span>✳</span></div>
  </div></div></section>
  <div className="benefit-strip"><div className="container benefit-strip-inner"><span><GraduationCap/> Class 10 & 12</span><span><FileText/> Digital resources</span><span><LibraryBig/> Personal library</span><span><ShieldCheck/> Transparent purchase flow</span></div></div>
  <section className="section" id="classes"><div className="container"><div className="section-header"><div><div className="eyebrow">START HERE</div><h2>Find your class.</h2><p>Pick the level that matches your learning journey.</p></div></div>
    <div className="class-grid"><Link to="/class-10" className="class-card class-10"><div><div className="class-badge">SECONDARY</div><h3>Class 10</h3><p>Build strong foundations and prepare at your own pace.</p><span className="class-link">Explore Class 10 <ArrowRight size={18}/></span></div><div className="class-number">10<span>✳</span></div></Link><Link to="/class-12" className="class-card class-12"><div><div className="class-badge">SENIOR SECONDARY</div><h3>Class 12</h3><p>Take the next step with organised subject resources.</p><span className="class-link">Explore Class 12 <ArrowRight size={18}/></span></div><div className="class-number">12<span>✳</span></div></Link></div>
  </div></section>
  <section className="section section-white" id="featured"><div className="container"><div className="section-header"><div><div className="eyebrow">THE STUDY SHELF</div><h2>Good things to learn from.</h2><p>A curated look at the resources waiting for you.</p></div><Button variant="secondary" to="/explore">View all resources <ArrowUpRight size={17}/></Button></div>{!picks.length&&<p>No resources are listed yet. Check back once the catalog is published.</p>}<div className="products-grid featured-grid">{picks.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd} onPreview={onPreview} inCart={cart.includes(p.id)}/>)}</div><div className="support-note"><FileText size={17}/> Preview listings show illustrative sample products and prices. Actual catalog content will be supplied by the store owner.</div></div></section>
  <section className="section" id="categories"><div className="container"><div className="section-header"><div><div className="eyebrow">LEARN YOUR WAY</div><h2>Different needs. One store.</h2><p>Discover resources by what you're working on today.</p></div></div><div className="categories-grid">{categories.map(c=>{const Icon=iconMap[c.icon];return <Link className={'category-card category-'+c.color} key={c.id} to={'/explore?category='+c.id}><div className="category-icon"><Icon size={30} strokeWidth={1.6}/></div><h3>{c.label}</h3><p>{c.descriptor}</p><span className="category-arrow"><ArrowRight size={19}/></span></Link>})}</div></div></section>
  <section className="section section-soft" id="how"><div className="container"><div className="section-header center"><div><div className="eyebrow">SO SIMPLE</div><h2>Less searching.<br/>More studying.</h2><p>Everything is designed to keep your learning organised.</p></div></div><div className="steps-grid">{[{icon:Search,title:'Find what you need',desc:'Filter by class, subject and resource type to find your fit.'},{icon:FileText,title:'Preview before deciding',desc:'See the learning-resource structure before you add it to your cart.'},{icon:LibraryBig,title:'Keep it in your library',desc:'Your account keeps your order history in one place.'}].map((x,i)=><article className="step" key={x.title}><span className="step-index">0{i+1}</span><div className="step-icon"><x.icon size={29}/></div><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div></div></section>
  <section className="section final"><div className="container final-box"><div><span className="tag final-tag"><Star size={15}/> A little better every day</span><h2>Your next chapter<br/>starts here.</h2><p>Find resources that work for you, and learn at your own pace.</p><Button to="/explore" variant="light">Start exploring <ArrowRight size={18}/></Button></div><div className="final-art" aria-hidden>✳<span>learn.</span></div></div></section>
 </main>
}
