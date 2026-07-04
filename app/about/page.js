import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "About Us — Orbit Works" };

export default function AboutPage() {
  return (
    <>
      <SiteNav />
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">About Us</div>
          <h1>A small studio, built for the long run</h1>
          <p>Why Orbit Works exists, and how we like to work.</p>
        </div>
      </div>
      <div className="wrap page-body">
        <h2>Who we are</h2>
        <p>
          Orbit Works is a product and software studio. We design and build websites, apps and
          SaaS products for founders and teams who care about the work still holding up six
          months after launch, not just how it looks on demo day.
        </p>

        <h2>How we work</h2>
        <ul>
          <li>Fixed timelines with clear milestones, agreed before we start.</li>
          <li>Every build is tested before handoff, not after a client finds the bug.</li>
          <li>You talk directly to the people building your project, not an account manager relay.</li>
          <li>We stay reachable after launch — support doesn't end at delivery.</li>
        </ul>

        <h2>The team</h2>
        <p>A small group of designers and engineers who'd rather ship fewer things well.</p>
        <div className="team-grid">
          <div className="team-card">
            <div className="tn">Design</div>
            <div className="tr">Brand & product design</div>
          </div>
          <div className="team-card">
            <div className="tn">Engineering</div>
            <div className="tr">Web & mobile builds</div>
          </div>
          <div className="team-card">
            <div className="tn">Support</div>
            <div className="tr">Post-launch care</div>
          </div>
        </div>

        <a className="back-link" href="/">
          ← Back to home
        </a>
      </div>
      <SiteFooter />
    </>
  );
}
