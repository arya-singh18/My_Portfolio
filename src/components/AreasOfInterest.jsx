import Section from "./Section"; import { Scale, ShieldCheck } from "lucide-react";
export default function AreasOfInterest(){return <Section id="interests" number="08" title="Areas of Interests" intro="The legal questions and practice areas that shape my developing interests.">
 <div className="interest-grid"><article className="interest-card"><Scale size={27}/><span>01 / PRACTICE AREA</span><h3>Dispute Resolution<br/>and Arbitration.</h3></article><article className="interest-card"><ShieldCheck size={27}/><span>02 / PRACTICE AREA</span><h3>White Collar<br/>Crimes.</h3></article></div>
 </Section>}
