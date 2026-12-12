import Section from "./Section"; import FileViewer from "./FileViewer"; import { Medal } from "lucide-react";
import { awardFiles } from "../data/documents";
const awards=[
 {title:"Consolation Award",sub:"1st ADR Research Paper Writing Competition",detail:"Emergency Arbitration in India with Special Reference to § 9A of the 2024 Amendment Bill: Enforcement Gaps & Global Alignment",org:"Campus Law Centre, University of Delhi."},
 {title:"Runners-up Award",sub:"TNNLU LAFESTO Competition, 2024",detail:"Events: PIL Drafting · Poster Making · Mime · Street Play · Lights! Law! Action!",org:"TNNLU"}
];
export default function Awards(){return <Section id="awards" number="06" title="Awards in Research and Others" intro="Recognition across legal research, advocacy and interdisciplinary activities.">
 <div className="awards-grid">{awards.map((a,i)=><article className="award-card" key={a.title}><div className="card-topline"><span>AWARD / 0{i+1}</span><Medal size={19}/></div><h3>{a.title}</h3><p className="award-sub">{a.sub}</p><p className="award-detail">{a.detail}</p><span className="award-org">{a.org}</span><FileViewer src={awardFiles[i]} label={`${a.title} certificate`}/></article>)}</div>
 </Section>}
