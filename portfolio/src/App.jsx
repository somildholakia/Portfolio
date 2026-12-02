import { useState } from 'react';
import { FaArrowDown,FaArrowUp,FaBars,FaTimes,FaDownload,FaExternalLinkAlt } from 'react-icons/fa';
import { aboutLinks as links,projects,experience,toolkit } from './portfolio.js';
const navigation=[['Work','#projects'],['About','#about'],['Experience','#journey'],['Contact','#contact']];
const external={target:'_blank',rel:'noreferrer'};
function Project({p}){
 return <article className="card">
  {p.live?<a className="shot" href={p.live} {...external} aria-label={'Open '+p.name}><img src={p.image} alt={p.name+' screenshot'} loading="lazy" width="1440" height="900"/></a>:<div className="shot weather"><img src={p.image} alt={p.name+' screenshot'} loading="lazy" width="850" height="850"/></div>}
  <div className="card-copy"><span className="label">{p.kind}</span><h3>{p.name}</h3><p>{p.description}</p>
   <ul className="stack" aria-label="Technologies">{p.stack.map(tag=><li key={tag}>{tag}</li>)}</ul>
   <div className="card-links">{p.live&&<a href={p.live} {...external}>Try the app <FaExternalLinkAlt/></a>}<a href={p.repo} {...external}>Source code <FaExternalLinkAlt/></a></div>
  </div>
 </article>;
}
export default function App(){
 const [menu,setMenu]=useState(false);
 return <>
  <a className="skip" href="#main">Skip to content</a>
  <header className="header"><div className="wrap top"><a href="#home" className="brand">SD<span>.</span></a><button className="menu" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} aria-controls="site-nav" onClick={()=>setMenu(!menu)}>{menu?<FaTimes/>:<FaBars/>}</button><nav className={menu?'open':''} id="site-nav" aria-label="Main navigation">{navigation.map(([label,href])=><a key={href} href={href} onClick={()=>setMenu(false)}>{label}</a>)}<a className="resume" href="/resume.pdf" download>Résumé <FaDownload/></a></nav></div></header>
  <main id="main">
   <section id="home" className="wrap hero"><div className="hero-copy"><span className="label"><b/> Mumbai, India</span><h1>Somil<br/>Dholakia<span>.</span></h1><p className="hero-role">Full-stack developer <span>·</span> Founder of Dyvona</p><p className="hero-lede">I build browser-based software, from a room where developers can work together to a studio for illustrated stories. I’m also studying Computer Science and contributing to open source.</p><div className="actions"><a className="primary" href="#projects">See selected work <FaArrowDown/></a><a href="/resume.pdf" className="secondary" download>Download résumé <FaDownload/></a></div></div>
    <figure className="portrait"><img src="/work/somil-dholakia.webp" fetchPriority="high" width="760" height="760" alt="Portrait of Somil Dholakia"/><figcaption><span>Somil Dholakia</span><span>Developer & founder</span></figcaption></figure>
   </section>
   <section className="work" id="projects"><div className="wrap"><div className="sec-head"><div><span className="label">Portfolio</span><h2>Selected work</h2></div><p>A few projects I’ve shipped or helped build. Open the apps or go straight to the source.</p></div><div className="grid">{projects.map(p=><Project p={p} key={p.name}/>)}</div><a href={links.github+'?tab=repositories'} {...external} className="all">More on GitHub <FaExternalLinkAlt/></a></div></section>
   <section className="wrap about" id="about"><div><span className="label">About me</span><h2>From idea to running app.</h2><p>I’m pursuing a B.Sc. in Computer Science at Nirmala Memorial Foundation College of Commerce &amp; Science (2024–2027). My projects are a way to learn the whole stack: the interface, how data moves, and what it takes to keep an app working once it’s deployed.</p><p>I founded <a href={links.dyvona}>Dyvona</a> to build websites and software for businesses. I also share what I’m learning and take part in open-source communities.</p></div><div id="skills" className="toolkit"><span className="label">Toolkit</span>{toolkit.map(([group,list])=><div key={group}><h3>{group}</h3><ul className="stack">{list.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div></section>
   <section className="experience" id="journey"><div className="wrap"><div className="sec-head"><div><span className="label">Experience</span><h2>Beyond the projects</h2></div><p>Programs, internships and communities that shaped how I work with other developers.</p></div><div className="timeline">{experience.map(([role,org,detail])=><article key={org}><span className="label">2026</span><div><h3>{role}</h3><p className="org">{org}</p><p>{detail}</p></div></article>)}</div></div></section>
   <section className="wrap contact" id="contact"><div><span className="label">Contact</span><h2>Let’s talk.</h2><p>I’m open to internships, open-source collaboration and conversations about what you’re building.</p></div><div className="actions"><a className="primary" href={links.mail}>Email me <FaExternalLinkAlt/></a><a className="secondary" href={links.linkedin} {...external}>LinkedIn <FaExternalLinkAlt/></a></div></section>
  </main>
  <footer className="wrap footer"><a href="#home" className="brand">SD<span>.</span></a><span>© {new Date().getFullYear()} Somil Dholakia</span><a href={links.github} {...external}>GitHub</a><a href="#home">Top <FaArrowUp/></a></footer>
 </>;
}
