import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar, { sections } from "./components/Sidebar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import MeritScholarship from "./components/MeritScholarship";
import Marksheets from "./components/Marksheets";
import ResearchPapers from "./components/ResearchPapers";
import MootAchievements from "./components/MootAchievements";
import Awards from "./components/Awards";
import Internships from "./components/Internships";
import AreasOfInterest from "./components/AreasOfInterest";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App(){
 const [menuOpen,setMenuOpen]=useState(false);
 const [active,setActive]=useState("");
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id);});
  },{rootMargin:"-28% 0px -58% 0px"});
  sections.forEach(([id])=>{const node=document.getElementById(id);if(node)observer.observe(node);});
  return ()=>observer.disconnect();
 },[]);
 useEffect(()=>{document.body.classList.toggle("menu-open",menuOpen);return ()=>document.body.classList.remove("menu-open");},[menuOpen]);
 return <div className="app-shell">
  <Navbar onMenu={()=>setMenuOpen(true)}/>
  <Sidebar open={menuOpen} onClose={()=>setMenuOpen(false)} active={active}/>
  <main><Hero/><div className="content-wrap"><section className="intro-strip" aria-label="About me"><div className="about-heading"><span className="about-rule"/><span className="about-label">ABOUT ME</span><h2>In Pursuit of<br/><em>Clarity &amp; Justice</em></h2></div><p className="about-copy">An aspiring legal professional with a keen interest in dispute resolution, commercial litigation and arbitration, committed to developing a strong foundation in legal research, advocacy and legal analysis.</p></section>
   <Education/><MeritScholarship/><Marksheets/><ResearchPapers/><MootAchievements/><Awards/><Internships/><AreasOfInterest/><Skills/><Contact/>
  </div></main>
  <Footer/>
 </div>;
}
