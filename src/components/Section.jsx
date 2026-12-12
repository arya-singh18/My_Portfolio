import { useEffect, useRef, useState } from "react";
export default function Section({ id, number, title, intro, children, className="" }) {
  const ref=useRef(null); const [shown,setShown]=useState(false);
  useEffect(()=>{
    const node=ref.current; if(!node) return;
    const observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setShown(true);observer.disconnect();}},{threshold:.08});
    observer.observe(node); return ()=>observer.disconnect();
  },[]);
  return <section id={id} ref={ref} className={`section reveal ${shown?"is-visible":""} ${className}`}>
    <div className="section-heading"><span className="eyebrow">{number} / PORTFOLIO</span><h2>{title}</h2>{intro&&<p>{intro}</p>}</div>
    {children}
  </section>;
}
