
export function Main() {
  return (
    <div
    className="titlebox"
    >
      <div className="welcome-section"

      >
        <section className="intro-text">
          <h1 className="anim anim-typewriter1 anim-glow">
            Hello, I'm <b className="marker">Jerry Josh J</b>
          </h1>
          <h1 className="anim anim-typewriter2 anim-glow">
            I'm a <b className="select-me anim-oops">Mathematician{" "}</b>
            <b className="role">.NET Full-Stack Developer</b>
            {/* Animated AI robot: blinking eyes, pulsing antenna, talking mouth, twinkling sparkle */}
            <span className="role-icon" aria-hidden="true">
              <svg className="ai-bot" viewBox="0 0 40 40">
                <path className="ai-spark" d="M33 3l1.4 3.6L38 8l-3.6 1.4L33 13l-1.4-3.6L28 8l3.6-1.4z" fill="#be3144" />
                <line x1="18" y1="6" x2="18" y2="12" stroke="#02365e" strokeWidth="2.5" />
                <circle className="ai-antenna" cx="18" cy="5" r="3" fill="#be3144" />
                <rect x="6" y="12" width="24" height="19" rx="6" fill="#02365e" />
                <rect x="2.5" y="17.5" width="3.5" height="8" rx="1.5" fill="#be3144" />
                <rect x="30" y="17.5" width="3.5" height="8" rx="1.5" fill="#be3144" />
                <circle className="ai-eye" cx="13" cy="20" r="3" fill="#ffe473" />
                <circle className="ai-eye" cx="23" cy="20" r="3" fill="#ffe473" />
                <rect className="ai-mouth" x="13" y="25.5" width="10" height="2.2" rx="1.1" fill="#ffe473" />
              </svg>
            </span>
          </h1>
          <p className="intro-sub">
            C#, ASP.NET Core, Azure | AI Agents
            <br />
            I build scalable .NET and Azure systems – and use AI agents to ship them faster.
          </p>
          <p className="intro-sub intro-location">Chennai, India (open to remote)</p>

        </section>
      </div>


    </div>
  );
}
