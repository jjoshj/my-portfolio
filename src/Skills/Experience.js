import React from "react";
import "./skills.css";
import Card from "@material-ui/core/Card";

const points = [
  "Designed and built mission-critical enterprise applications with C#, .NET Framework, .NET Core, ASP.NET MVC and SQL Server using clean architecture and design patterns.",
  "Implemented asynchronous, event-driven messaging with Azure Service Bus queues for background processing and inter-service communication.",
  "Built and maintained build/release pipelines in Azure DevOps for CI/CD.",
  "Owned the Google Business Profile / Google Reviews / Google Insights / Facebook Insights sync: Azure Functions timer triggers + Service Bus + ASP.NET Core Web API + SQL Server; made third-party API sync reliable and tuned slow queries with Dynatrace.",
  "Built a Business Metrics Dashboard on Azure Function Apps (HTTP triggers) and Node.js aggregating third-party data for analytics.",
  "Built an end-to-end WhatsApp commerce flow for a national footwear retail chain (voice-bot call → product discovery → delivery/pickup → payment → order tracking).",
  "Integrated Razorpay payments, OAuth 2.0 and webhook-based third-party APIs.",
  "Used Claude Code and AI agents daily for code generation, debugging, refactoring and reviews; automated routine dev tasks to improve team productivity.",
  "Worked in Agile Scrum teams: sprint planning, code reviews, releases.",
];

export function Experience() {
  return (
    <div style={{ textAlign: "center" }} data-aos="fade-up">
      <hr style={{ width: "95%", border: "3px solid #be3144", backgroundColor: "#ffe473" }} />
      <h1>Experience</h1>
      <div className="experience">
        <Card className="experience-card">
          <div className="experience-head">
            <h3>Software Developer – Sulekha.com, Chennai</h3>
            <span className="experience-date">Nov 2021 – Present</span>
          </div>
          {/* Plain divs, not ul/li: the menu styles apply to every ul/li on the page. */}
          {points.map((p) => (
            <div className="experience-point" key={p}>
              {p}
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}
