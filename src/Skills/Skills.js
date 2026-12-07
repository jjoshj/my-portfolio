import "./skills.css";
import React, { useEffect } from "react";
import {  Image } from "react-bootstrap";
import Aos from "aos";
import "aos/dist/aos.css";

const logos = [
  ["csharp", "C#"],
  ["dotnet", ".NET Core / ASP.NET Core"],
  ["azure", "Azure Functions & Service Bus"],
  ["azuredevops", "Azure DevOps (CI/CD)"],
  ["sqlserver", "SQL Server"],
  ["mysql", "MySQL"],
  ["ai", "AI Agents & Claude Code"],
  ["nodejs", "Node.js"],
  ["typescript", "TypeScript"],
  ["javascript", "JavaScript"],
  ["angular", "Angular"],
  ["react", "React JS"],
  ["html", "HTML"],
  ["css", "CSS"],
  ["git", "Git"],
];

const groups = [
  ["Languages & Frameworks", "C#, .NET Core / .NET 6+, .NET Framework 4.7, ASP.NET Core, ASP.NET MVC, Web API, Razor Pages, Node.js, TypeScript, JavaScript"],
  ["Cloud & DevOps", "Azure Functions (HTTP + timer triggers), Azure Service Bus, Azure DevOps, Azure Pipelines (CI/CD), Git, AWS (basic)"],
  ["AI", "AI Agents, Agentic AI, LLM integration, Claude Code, Claude AI, AI-assisted development"],
  ["Architecture", "REST APIs, Microservices, Serverless, Event-driven architecture, Clean Architecture, Design Patterns"],
  ["Frontend", "Angular, React.js, HTML, CSS"],
  ["Databases", "Microsoft SQL Server, MySQL, Sequelize ORM, query & performance tuning"],
  ["Integrations", "WhatsApp Business API, Meta templates, Razorpay, OAuth 2.0, Webhooks, Google Business Profile / Reviews / Insights APIs, Facebook Insights API"],
  ["Monitoring", "Dynatrace (performance bottlenecks, slow queries)"],
  ["Practices", "Agile Scrum, code reviews, feature-flag rollouts, edge-case testing"],
];

export  function Skills() {
  useEffect(() => {
    Aos.init({ duration: 1000 });
  }, []);
  return (

    <div className="skillset">
      <div className="skill-title" data-aos="fade-up">
      <hr style={{width:"95%",border:"3px solid #be3144",backgroundColor:"#ffe473"}}/>
        <h2>Skills</h2>

      </div>
      <div className="skills">
        {logos.map(([file, label]) => (
          <div data-aos="fade-up" key={file}>
            <Image
              className="skill-image"
              src={`img/skills/${file}.svg`}
              alt={label}
              rounded
            />
            <div>{label}</div>
          </div>
        ))}
      </div>

      <div className="skill-groups">
        {groups.map(([title, items]) => (
          <div className="skill-group" data-aos="fade-up" key={title}>
            <b>{title}</b>
            <p>{items}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
