import { GraduationCap, Award, TrendingUp } from "lucide-react";
import Section from "./Section";
export default function Education(){
 return <Section id="education" number="01" title="Education" intro="Building a rigorous academic foundation for a career in law.">
  <div className="education-grid">
   <article className="education-card feature-card"><div className="card-topline"><span>ACADEMIC PROFILE</span><GraduationCap size={19}/></div><p className="degree-label">UNDERGRADUATE · INTEGRATED PROGRAMME</p><h3>B.B.A. LL.B.</h3><p className="institution"><strong>Symbiosis Law School, NOIDA</strong></p><div className="degree-foot"><span>2024 — 2029</span><span>NEW DELHI NCR, INDIA</span></div></article>
   <article className="cgpa-card"><span className="eyebrow">CURRENT CGPA</span><strong>8.75</strong><span className="cgpa-caption">OUT OF 10.00</span><div className="cgpa-rule"/></article>
   <article className="achievement-list"><div className="card-topline"><span>ACADEMIC RECOGNITION</span><Award size={18}/></div>
    {["Among the Top 5 students in the batch.","Semester Topper in Semester 3.","Recipient of the SIU Merit Scholarship."].map((item,i)=><div className="achievement-row" key={item}><span>0{i+1}</span><p>{item}</p><TrendingUp size={15}/></div>)}
   </article>
  </div>
 </Section>;
}
