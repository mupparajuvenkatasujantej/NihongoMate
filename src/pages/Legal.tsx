export default function Legal({ kind }: { kind: "terms" | "privacy" }) {
  const terms = kind === "terms";
  return (
    <div className="narrow page legal">
      <h1>{terms ? "Terms and Conditions" : "Privacy Policy"}</h1>
      <div className="alert info-box">
        This is a simple starter text for development. Have a legal professional review and complete it before you launch NihongoMate publicly.
      </div>
      {terms ? (
        <>
          <h2>Using NihongoMate</h2>
          <p>NihongoMate provides Japanese learning lessons, vocabulary and practice tools. You agree to use the service lawfully and to keep your login details private.</p>
          <h2>Your account</h2>
          <p>You must give accurate information when you register. You are responsible for activity under your account.</p>
          <h2>Teachers</h2>
          <p>Teacher accounts need a JLPT N1 or N2 qualification and approval by NihongoMate before they can publish content.</p>
          <h2>Changes</h2>
          <p>Features may change as the platform grows. Features described as “coming soon” are not guaranteed.</p>
        </>
      ) : (
        <>
          <h2>What we collect</h2>
          <p>Your name, date of birth, country, phone number, email, optional profile picture, display language, and your learning activity (level, goals, interests, test results and completed lessons).</p>
          <h2>How we protect it</h2>
          <p>Passwords are never stored as text; they are stored as secure hashes. Login uses a protected cookie.</p>
          <h2>How we use it</h2>
          <p>To run your account, personalise your learning and show your progress. We do not sell your data.</p>
          <h2>Your choices</h2>
          <p>You can change your display language in Settings at any time.</p>
        </>
      )}
    </div>
  );
}
