import TeamMember from "./TeamMember";

const captains = [
  {
    email: "mailto:iabro@student.ubc.ca",
    linkedin: "https://www.linkedin.com/in/ibaadabro/",
    name: "Ibaad Abro",
    title: "Captain",
  },
  {
    email: "mailto:rrueda@student.ubc.ca",
    linkedin: "https://www.linkedin.com/in/ryza-rueda",
    name: "Ryza Rueda",
    title: "Captain",
  },
];

const leadSubteams = [
  {
    id: "chemical",
    title: "Chemical",
    members: [
      {
        email: "mailto:clyeung@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/clement-ly-yeung-b056aa394/",
        name: "Clement Yeung",
        title: "Chemical Lead",
      },
      {
        email: "mailto:ggracey3@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/gus-gracey-4bb699382/",
        name: "Gus Gracey",
        title: "Chemical Lead",
      },
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    members: [
      {
        email: "mailto:corashao@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/cora-shao-ece/",
        name: "Cora Shao",
        title: "Electrical Lead",
      },
      {
        email: "mailto:acheng84@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/alan-chengg/",
        name: "Alan Cheng",
        title: "Electrical Lead",
      },
    ],
  },
  {
    id: "mechanical",
    title: "Mechanical",
    members: [
      {
        email: "mailto:amlee27@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/amber-lee-8a327a302/",
        name: "Amber Lee",
        title: "Mechanical Lead",
      },
      {
        email: "mailto:kwong002@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/kevinwong4947/",
        name: "Kevin Wong",
        title: "Mechanical Lead",
      },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    members: [
      {
        email: "mailto:sqian18@student.ubc.ca",
        linkedin: "https://www.linkedin.com/in/stephanie-qian-020a74303/",
        name: "Stephanie Qian",
        title: "Operations Lead",
      },
    ],
  },
];

export default function TeamMembers() {
  return (
    <div className="team-role-groups">
      <section className="team-role-group" aria-labelledby="team-captains">
        <h3 id="team-captains">Captains</h3>
        <div className="team-grid">
          {captains.map((member) => (
            <TeamMember key={member.name} {...member} />
          ))}
        </div>
      </section>

      <section className="team-role-group" aria-labelledby="team-leads">
        <h3 id="team-leads">Team leads</h3>
        <div className="team-subteam-groups">
          {leadSubteams.map((subteam) => (
            <div className="team-subteam" aria-labelledby={`team-leads-${subteam.id}`} key={subteam.id}>
              <h4 id={`team-leads-${subteam.id}`}>{subteam.title}</h4>
              <div className="team-grid">
                {subteam.members.map((member) => (
                  <TeamMember key={member.name} {...member} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
