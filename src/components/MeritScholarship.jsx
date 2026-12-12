import { Award } from "lucide-react";
import Section from "./Section";
import FileViewer from "./FileViewer";
import { meritScholarshipFile } from "../data/documents";

export default function MeritScholarship(){
  return <Section id="merit-scholarship" number="02" title="Merit Scholarship in Academics" intro="Recognition of academic performance through a partial fee waiver.">
    <article className="scholarship-card">
      <div className="scholarship-copy">
        <div className="card-topline"><span>ACADEMIC RECOGNITION</span><Award size={19}/></div>
        <h3>Merit Scholarship</h3>
        <p>Awarded partial fee waiver in academic fees.</p>
      </div>
      <div className="scholarship-proof">
        <FileViewer src={meritScholarshipFile} label="Merit Scholarship"/>
      </div>
    </article>
  </Section>;
}
