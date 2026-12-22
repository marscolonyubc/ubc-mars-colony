import { FaEnvelope, FaLinkedinIn } from "react-icons/fa";
import team from "../../content/text/team.yaml";
import "./TeamLeadership.css";

function MemberGrid({ members }) {
  return (
    <div className="team-grid">
      {members.map(({ name, role, email, linkedin }) => (
        <article className="team-card" key={name}>
          <div className="team-member-info">
            <h3>{name}</h3>
            <span className="member-title">{role}</span>
            <div className="member-links">
              {email && (
                <a target="_blank" rel="noreferrer" href={`mailto:${email}`}>
                  <FaEnvelope aria-hidden="true" /> Email
                </a>
              )}
              {linkedin && (
                <a target="_blank" rel="noreferrer" href={linkedin}>
                  <FaLinkedinIn aria-hidden="true" /> LinkedIn
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function TeamLeadership() {
  return (
    <div className="team-role-groups">
      <section className="team-role-group" aria-labelledby="team-captains">
        <h3 id="team-captains">Captains</h3>
        <MemberGrid members={team.captains} />
      </section>

      <section className="team-role-group" aria-labelledby="team-leads">
        <h3 id="team-leads">Team leads</h3>
        <div className="team-subteam-groups">
          {team.team_leads.map(({ subteam, members }) => (
            <div className="team-subteam" key={subteam}>
              <h4>{subteam}</h4>
              <MemberGrid members={members} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
