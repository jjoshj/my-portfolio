import React from 'react';
import "./skills.css";
import Card from '@material-ui/core/Card';

const projects = [
  {
    title: "WhatsApp AI Shopping Assistant (LLM)",
    about: "Customers describe an occasion and outfit in plain language (\"wedding, navy shirt, beige trousers\"); the LLM understands it and recommends footwear from the retailer's real product catalogue. Integrated WhatsApp + LLM + catalogue via .NET APIs. Lesson: ground the model strictly in real catalogue data or it invents products.",
    tech: "LLM, AI Agents, .NET, WhatsApp API",
  },
  {
    title: "WhatsApp Commerce Flow – National Footwear Retailer",
    about: "Voice-bot call to order tracking on WhatsApp. Integrated live store-stock, order-management and payment-gateway APIs with OAuth 2.0 and webhooks; 15+ Meta-approved templates; feature-flag rollout tested across 76 edge cases.",
    tech: "TypeScript, Node.js, Azure Functions, OAuth 2.0, Webhooks",
  },
  {
    title: "Google & Facebook Business Insights Sync",
    about: "Scheduled sync of reviews, profiles and insights from Google and Facebook APIs.",
    tech: "Azure Functions (timer), Azure Service Bus, ASP.NET Core, SQL Server, Azure DevOps, Dynatrace",
  },
  {
    title: "CRMBI – Enterprise CRM Platform",
    about: "Sulekha's CRM for customer interaction and relationship management.",
    tech: "React.js, .NET Framework 4.7, SQL Server",
  },
  {
    title: "ProManage – SaaS Digital-Marketing Platform",
    about: "Integrated multiple third-party business and social-media APIs; reusable Angular components.",
    tech: ".NET Razor Pages, Angular, TypeScript, SQL Server, MySQL, Sequelize",
  },
  {
    title: "Business Metrics Dashboard",
    about: "Fetches, processes and aggregates third-party data for analytics and reporting.",
    tech: "Azure Function Apps, Node.js",
  },
  {
    title: "Razorpay Payment Integration",
    about: "Payment processing and transaction workflows.",
    tech: "Razorpay, .NET",
  },
];

export  function Project() {


  return (
    < div style={{textAlign:"center"}}>
       <hr style={{width:"95%",border:"3px solid #be3144",backgroundColor:"#ffe473"}}/>
     <h1> Project</h1>

    <div  className="project" >
      {projects.map((p) => (
        <Card className="project-card" key={p.title}>
          {/* Title band in place of a screenshot: internal systems aren't shown publicly. */}
          <div className="project-banner">{p.title}</div>
          <p><b>About:</b> {p.about}</p>
          <div><b>Techniques Used:</b><p>{p.tech}</p></div>
        </Card>
      ))}
    </div>

    <div className="say-hai">
      <h2>Say Hai</h2>
      <p>Open to .NET / Azure / AI-agent roles in Chennai or remote.</p>
      <p>
        <a href="mailto:jerryjosh607@gmail.com?subject=Hey!">jerryjosh607@gmail.com</a>
        {" · "}
        <a href="https://www.linkedin.com/in/jerry-josh/" target="_blank" rel="noreferrer">linkedin.com/in/jerry-josh</a>
      </p>
    </div>
    </div>
  );
}
