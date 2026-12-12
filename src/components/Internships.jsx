 
import Section from "./Section";
import FileViewer from "./FileViewer";
import { internshipFiles } from "../data/documents";

const internships = [
  {
    org: "High Court of Judicature, Patna, Bihar.",
    status: "COMPLETED",
    kind: "completed",
    fileIndex: 0
  },
  {
    org: "District and Sessions Court, Bhagalpur, Bihar.",
    status: "COMPLETED",
    kind: "completed",
    fileIndex: 1
  },
  {
    org: "Kumar Chandiwal & Associates, New Delhi.",
    status: "COMPLETED",
    kind: "completed",
    fileIndex: 2
  },
  {
    org: "Karanjawala & Co., New Delhi.",
    status: "ONGOING",
    kind: "ongoing",
    tasks: [
      "Assisted in drafting a Statement of Defence and Counterclaim in a commercial arbitration involving allegations of defective moulds, delivery delays and claims for unpaid dues, additional charges, interest and costs.",
      "Researched whether an ED application seeking a Non-Bailable Warrant for non-compliance with Section 50 PMLA summons becomes infructuous upon the subsequent filing of a prosecution complaint.",
      "Researched the implementation of the six-month timeline for execution proceedings laid down in Rahul S. Shah v. Jinendra Kumar Gandhi and subsequent observations in Periyammal v. V. Rajamani concerning prolonged pendency and High Court monitoring.",
      "Researched whether D1 could file its evidence affidavit despite a pending impleadment application by D3 and D4 under Order I Rule 10(2) CPC, following liberty granted by the DRT."
    ]
  },
  {
    org: "Chambers of Adv. Radhika Bishwajit Dubey (Arbitrator & Former Partner, Cyril Amarchand Mangaldas, New Delhi).",
    status: "UPCOMING",
    kind: "upcoming"
  }
];

export default function Internships() {
  return (
    <Section
      id="internships"
      number="07"
      title="Internship Certificates"
      intro="Practical exposure to courtrooms, chambers and legal practice."
    >
      <div className="internship-list">
        {internships.map((item, index) => (
          <article className="internship-row" key={item.org}>
            <div className="internship-index">0{index + 1}</div>

            <div className="internship-info">
              <span className={`status ${item.kind}`}>
                {item.status}
              </span>

              <h3>{item.org}</h3>

              {item.tasks && (
                <ul className="internship-tasks">
                  {item.tasks.map((task, taskIndex) => (
                    <li key={taskIndex}>{task}</li>
                  ))}
                </ul>
              )}
            </div>

            {item.fileIndex !== undefined ? (
              <div className="internship-file">
                <FileViewer
                  src={internshipFiles[item.fileIndex]}
                  label="Internship certificate"
                />
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}

