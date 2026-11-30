"use client";
import { useState } from "react";

const experiences = [
  {
    title: "SQA Automation Engineer",
    company: "Lyxa",
    year: "May 2025 - Present",
    description: "",
    responsibilities: [
      "Established scalable QA automation from scratch, accelerating testing and reducing manual effort across teams.",
      "Built TRPC API test cases from Figma and docs; automated testing workflows.",
      "Performed load testing to ensure system stability under real world demand.",
      "Collaborated cross-functionally with frontend/backend teams in BD & Lebanon HQ.",
      "Reproduced live bugs from users to support dev teams with accurate diagnosis.",
      "Write automation scripts for data setup and end-to-end testing to streamline and speed up QA cycles.",
    ],
  },
  {
    title: "Lead SQA Engineer",
    company: "Finix Code",
    year: "October 2023 - May 2025",
    description: "",
    responsibilities: [
      "Ensured high product quality by executing comprehensive manual and automated testing strategies across web and API layers.",
      "Designed and implemented effective test plans and test cases using industry-standard tools, accelerating defect detection and release cycles.",
      "Proactively identified, documented, and communicated bugs, contributing to faster resolution and improved user experience.",
      "Developed and maintained test automation frameworks using Cypress, OWASP ZAP, JMeter, and Postman, significantly reducing regression testing time.",
      "Led and mentored junior QA team members, improving team efficiency and fostering professional growth through hands-on guidance and task oversight.",
    ],
  },
  {
    title: "SQA Engineer",
    company: "iLafe LLC",
    year: "August 2021 - September 2023",
    description: "",
    responsibilities: [
      "Create and Execute Test Plans, Test Cases using different tools.",
      "Identifying, Documenting, and Reporting Bugs and Errors.",
      "Perform different types of testing to deliver high quality products.",
      "Automation: Implements test automation using Jmeter and Postman.",
    ],
  },
  {
    title: "Officer",
    company: "bKash",
    year: "February 2020 – July 2021",
    description: "",
    responsibilities: [
      "Understand user needs and ensure a seamless user experience.",
      "Responded to customers’ fraudulent complaints and took appropriate actions.",
      "Escalate customer issues to appropriate teams.",
    ],
  },
];

export default function ExperienceSection() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedExperience = experiences[selectedIndex];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 md:mb-10">
        Experience
      </h2>
      <div className="flex flex-col gap-8 md:flex-row md:gap-0">
        {/* Left: Experience List */}
        <div className="flex flex-col gap-4 md:w-2/5" role="tablist" aria-orientation="vertical">
          {experiences.map((experience, index) => {
            const selected = index === selectedIndex;
            return (
              <button
                key={experience.company}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setSelectedIndex(index)}
                className={`w-full text-left p-4 rounded-lg transition duration-200 ease-in-out ${
                  selected
                    ? "bg-[#ffffffe0] text-black"
                    : "bg-[#00000028] text-white hover:bg-gray-800"
                }`}
              >
                <h3 className="text-lg font-serif font-bold">{experience.title}</h3>
                <p className="text-sm font-serif">{experience.company}</p>
                <p className="text-xs font-serif text-gray-500">{experience.year}</p>
                {experience.description && (
                  <p className="text-xs font-serif font-bold mt-1">
                    {experience.description}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden md:block w-px bg-gray-400 mx-8" />

        {/* Right: Responsibilities */}
        <div className="md:flex-1 min-w-0" role="tabpanel">
          <h3 className="text-xl font-bold mb-4">{selectedExperience.title}</h3>
          <p className="text-sm mb-2">{selectedExperience.company}</p>
          <p className="text-sm mb-4 text-gray-400">{selectedExperience.year}</p>
          <ul className="list-disc pl-5 space-y-2">
            {selectedExperience.responsibilities.map((responsibility) => (
              <li key={responsibility}>{responsibility}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
