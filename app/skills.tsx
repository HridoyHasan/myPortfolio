// components/Skills.tsx

const skills = [
  {
    category: "Testing",
    items: [
      { name: "Test Case Design", image: "/tc.png" },
      { name: "Defect Tracking", image: "/dt.png" },
      { name: "Debugging", image: "/db.png" },
      { name: "Manual Testing", image: "/mt.png" },
      { name: "Automation", image: "/at.png" },
      { name: "API Testing", image: "/api.png" },
    ],
  },
  {
    category: "Basic Web Development",
    items: [
      { name: "HTML5", image: "/html.svg" },
      { name: "TailWind", image: "/t.svg" },
      { name: "JavaScript", image: "/js.svg" },
      { name: "TypeScript", image: "/ts.svg" },
      // { name: "C#", image: "/c++.svg" },
      { name: "MongoDB", image: "/mongo.svg" },
      // { name: "Node.js", image: "/node.svg" },
      { name: "Next.js", image: "/next.svg" },
      // { name: "React", image: "/react.svg" },
      // { name: "ASP.net", image: "/asp.png" },
      { name: "MySQL", image: "/mysql.svg" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Postman", image: "/post.svg" },
      { name: "OWASP ZAP", image: "/owas.png" },
      { name: "Apache JMeter", image: "/jmeter.svg" },
      { name: "Cypress", image: "/Cypress.svg" },
      { name: "Jira", image: "/jira.svg" },
      { name: "Figma", image: "/Figma.svg" },
      { name: "GitLab", image: "/gitlab.svg" },
      { name: "Slack", image: "/slack.png" },
      { name: "Confluence", image: "/conf.svg" },
    ],
  },
];

export default function Skills() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
      <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-black">Skills</h2>
      {skills.map((skillCategory) => (
        <div key={skillCategory.category} className="mb-10 last:mb-0">
          <h3 className="text-xl sm:text-2xl font-semibold mb-6 text-gray-800">
            {skillCategory.category}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-6">
            {skillCategory.items.map((skill) => (
              <div
                key={skill.name}
                className="skill-card flex flex-col items-center justify-center bg-gray-100 p-3 sm:p-4 rounded shadow-lg"
              >
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
                />
                <p className="mt-2 text-sm sm:text-base text-gray-700 break-words">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
