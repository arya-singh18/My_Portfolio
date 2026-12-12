import Section from "./Section"; import { BookOpenCheck, FileText, Search, Library } from "lucide-react";
const skills=[["SCC Online & Manupatra","Well-versed with legal research databases.",Library],["Microsoft Word","Proficient in document preparation and formatting.",FileText],["OSCOLA & Bluebook","Strong command of referencing conventions.",BookOpenCheck],["Legal Research","Research, analysis and synthesis of legal materials.",Search]];
export default function Skills(){return <Section id="skills" number="09" title="Skills" intro="Research tools and working capabilities supporting precise legal work.">
 <div className="skills-grid">{skills.map(([title,desc,Icon],i)=><article className="skill-card" key={title}><span className="skill-index">0{i+1}</span><Icon size={21}/><h3>{title}</h3><p>{desc}</p></article>)}</div>
 </Section>}
