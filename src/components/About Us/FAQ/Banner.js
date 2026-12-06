import "./Banner.css";

const questions = [
  ["Do I have to be an engineering student to apply?", "No. We consider people from all backgrounds, the most important requirement is an eagerness to learn!"],
  ["Do we get paid?", "No. We are a passionate group of volunteers."],
  ["Can I apply even though I'm in first year?", "Yes, first years are welcome to apply, there are first years who successfully join UBC Mars Colony every year."],
  ["When are you open for applications?", "We have 2 recruitment sessions, one in September and the other in January. But we are always accepting applications. Please feel free to send to ubcmarscolony@gmail.com"],
  ["Can I join the team even though I'm not a UBC student?", "\u201cYes. However, this is limited to non-hands on activities. This is because UBC APSC is not able to grant the same safety insurance which typical UBC student members receive after their training. Activities such as simulations, CAD designs, and coding are allowed."],
  ["How big is your team?", "We have around 30 members in our whole team divided into smaller sub-teams."],
  ["How much time commitment?", "We have 5 hour minimum commitment in-person for general team members every Saturday."],
  ["What positions are you recruiting for?", "The available opportunities are always changing, so please check back often on our social media and website."],
];

export default function Banner() {
  return (
    <div className="faq-list">
      {questions.map(([question, answer]) => (
        <details name="team-faq" key={question}>
          <summary>{question}</summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
