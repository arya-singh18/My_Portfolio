import { ArrowDown, ArrowDownRight, ArrowDownToLine, Bold } from "lucide-react";
import { cvFile } from "../data/documents";

export default function Hero() {
  return <section className="hero" id="home">
    <div className="hero-photo" aria-hidden="true" />

    <div className="hero-topline">
      <span>PERSONAL PORTFOLIO <i>—</i> 2026</span>
      <span >NOIDA, INDIA <b>28°32′N</b></span>
    </div>

    <div className="hero-main">
      <div className="hero-kicker"><span className="kicker-dot"/> LAW / RESEARCH / ADVOCACY</div>

      <h1>ARYA<br/><em>SINGH.</em></h1>

      <div className="hero-bottom">
        <div>
          <p className="hero-role">Aspiring Dispute Resolution Lawyer</p>
          <p className="hero-meta" style={{ fontSize: "13px" }}>B.B.A. LL.B. Student<br/>Symbiosis Law School, NOIDA · 2024-2029</p>
        </div>
        <p className="hero-intro" style={{ fontSize: "13px" }}>A legal professional in the making, committed to research, advocacy and the pursuit of justice.</p>
      </div>

      <div className="hero-actions">
        <a href="#education" className="explore-link">EXPLORE MY PORTFOLIO <ArrowDownRight size={17}/></a>
        <a href={cvFile} className="cv-download" download="Arya-Singh-CV.pdf"><ArrowDownToLine size={15}/> DOWNLOAD CV</a>
      </div>

    </div>

    <div className="hero-scroll-cue" aria-hidden="true"><ArrowDown size={22}/></div>
  </section>;
}
