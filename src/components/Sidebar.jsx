import { X, ArrowUpRight } from "lucide-react";
export const sections = [
  ["education","Education"],["merit-scholarship","Merit Scholarship in Academics"],["marksheets","Marksheets"],["research","Research Papers and Publications"],
  ["moot","Moot Achievements"],["awards","Awards in Research and Others"],
  ["internships","Internship Certificates"],["interests","Areas of Interests"],["skills","Skills"],["contact","Connect Me"]
];
export default function Sidebar({ open, onClose, active }) {
  return <>
    <div className={`menu-backdrop ${open ? "visible" : ""}`} onClick={onClose}/>
    <aside className={`sidebar ${open ? "open" : ""}`} aria-hidden={!open}>
      <div className="sidebar-head"><span className="eyebrow">ARYA SINGH / INDEX</span><button className="icon-button" onClick={onClose} aria-label="Close menu"><X size={19}/></button></div>
      <nav>{sections.map(([id,label],i)=><a key={id} href={`#${id}`} className={active===id?"active":""} onClick={onClose}><span className="nav-num">0{i+1}</span><span>{label}</span><ArrowUpRight size={15}/></a>)}</nav>
      <div className="sidebar-foot">B.B.A. LL.B. · SYMBIOSIS LAW SCHOOL, NOIDA</div>
    </aside>
  </>;
}
