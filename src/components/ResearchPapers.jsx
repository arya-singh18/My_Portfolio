import Section from "./Section"; import FileViewer from "./FileViewer"; import { BookOpen } from "lucide-react";
import { researchFiles } from "../data/documents";
const papers=[
"Emergency Arbitration in India with Special Reference to § 9A of the 2024 Amendment Bill: Enforcement Gaps & Global Alignment",
"Hospitality meets Accountability: Impact of the Consumer Protection Act on Hotels and the Tourism Industry",
"Custodial Violence in India: The Silent Erosion of Human Rights",
"Decolonizing Justice: The Philosophy of Criminal Justice Administration under the Bharatiya Nyaya Sanhita"
];
export default function ResearchPapers(){return <Section id="research" number="04" title="Research Papers and Publications" intro="Selected academic writing and research contributions.">
 <div className="research-grid">{papers.map((p,i)=><article className="research-card" key={p}><div className="research-meta"><span>RESEARCH / 0{i+1}</span><BookOpen size={17}/></div><h3>{p}</h3><div className="research-upload"><FileViewer src={researchFiles[i]} label={`Research paper ${i+1}`}/></div></article>)}</div>
 </Section>}
