import Section from "./Section";
import FileViewer from "./FileViewer";
import { marksheets } from "../data/documents";
export default function Marksheets(){return <Section id="marksheets" number="03" title="Marksheets" intro="Academic records · Semester-wise results and transcripts.">
 <div className="upload-grid">{marksheets.map((item,n)=><article className="document-card" key={item.src}><div className="doc-card-head"><span className="doc-number">0{n+1}</span><span className="eyebrow">ACADEMIC RECORD</span></div><h3>{item.title}</h3><FileViewer src={item.src} label={item.title}/></article>)}</div>
 </Section>}
