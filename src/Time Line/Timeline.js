import "../Time Line/timeline.css";
import Button from '@material-ui/core/Button';


export function Timeline(){
    return (
        <div className="Timeline">
          <h1>About Jerry</h1>
          <p><b>Name</b>         : Jerry Josh J</p>
          <p><b>Role</b>         : .NET Full Stack Developer | C#, ASP.NET Core, Azure | AI Agents</p>
          <p><b>Location</b>     : Chennai, India (open to remote)</p>
          <p className="about-text">.NET Full Stack Developer with 5 years of experience building scalable enterprise
            applications with C#, .NET Core, ASP.NET Core, SQL Server and Azure. I build REST APIs and serverless,
            event-driven systems using Azure Functions, Azure Service Bus and Azure DevOps pipelines. I use AI agents
            and Claude Code every day to speed up code generation, debugging, refactoring and reviews – and I review
            every AI change like a teammate's pull request. Strong in clean architecture, performance tuning and Agile
            delivery. Currently looking for larger-scale cloud and AI-driven engineering work with more ownership of
            design and delivery.</p>
          <p className="about-text">I was born and brought up in Cuddalore and completed my schooling there, then
            studied Mathematics at Loyola College, Chennai. I love playing football and have represented my hostel
            team in many competitions.</p>


          <section id="career">
            <div className="section_title">
              <h3>Time Line</h3>
              <p className="section_subtitle">From school to today</p>
            </div>
            <div className="career_group">
              <div className="careeritem">
                <span className="careerdate">2014
                </span>

                <div className="career_timeline"></div>
                <div className="career_text">
                  <h4>
                    Krishnasamy Memorial Matriculation Higher Secondary School,
                    Cuddalore
                  </h4>
                  <p>
                  Class 10th is my best class although it was board but
                   we created lots of memories in our school and
                   every moment spent in class 10th is unforgettable.
                   Finally I scored well and got 100% in Science.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">2016</span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h4>
                    Krishnasamy Memorial Matriculation Higher Secondary School,
                    Cuddalore
                  </h4>
                  <p>
                    Class 12th. This class may be the best class of everyone's life...
                    Till this class you never understand the importance of your school and teachers,
                    but once this class gets over you miss your school and teachers a lot, and especially your friends.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">
                  2016 - 2019
                  <div>
                    <img
                      className="timelineImage"
                      src="https://upload.wikimedia.org/wikipedia/en/1/13/Loyola_College_Chennai_-_Coat_of_arms.png"
                      alt="logo"
                    />
                  </div>
                </span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Loyola College, Chennai</h2>
                  <p>
                  B.Sc. Mathematics – 72%. Received the Diligence and Regulations Award in February 2018.
                  Loyola is ranked among the top colleges in India by NIRF (National Institutional Ranking Framework).
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">
                  2019 - 2021
                  <div>
                    <img
                      className="timelineImage"
                      src="https://upload.wikimedia.org/wikipedia/en/1/13/Loyola_College_Chennai_-_Coat_of_arms.png"
                      alt="logo"
                    />
                  </div>
                </span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Loyola College, Chennai</h2>
                  <p>
                  M.Sc. Mathematics – 85%.
                  Doing a Bachelor degree in Mathematics takes only 2% of your hair
                  but doing a Masters in Mathematics takes 25% of your hair.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">
                  June 2021
                  <div>
                    <img
                      className="timelineImage"
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxKZodQUvuwJ1NF9U-12TFoXVA-reVNRDzug&usqp=CAU"
                      alt="logo"
                    />
                  </div>
                </span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Full Stack Developer Bootcamp</h2>
                  <p>
                  I hear and I forget.
                   I see and I remember.
                   I do and I understand.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">Nov 2021</span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Sulekha.com, Chennai</h2>
                  <p>
                  Joined as a Software Developer – enterprise applications with C#, .NET Framework,
                  ASP.NET MVC and SQL Server, then Azure Functions, Azure Service Bus and Azure DevOps pipelines.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">May 2023</span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Certificate of Excellence</h2>
                  <p>
                  Awarded at Sulekha.com by CEO Satya Prabhakar.
                  </p>
                </div>
              </div>
              <div className="careeritem">
                <span className="careerdate">Today</span>
                <div className="career_timeline"></div>
                <div className="career_text">
                  <h2>Cloud, Integrations &amp; AI Agents</h2>
                  <p>
                  Building WhatsApp commerce flows, an LLM shopping assistant grounded in real catalogue data,
                  and shipping faster with Claude Code and AI agents every day.
                  </p>
                </div>
              </div>

              <Button
     href="/Jerry_Josh_Resume.pdf" download
     className="resumebuttom">Download Resume</Button>
            </div>

          </section>


        </div>
      );
}
