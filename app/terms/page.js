import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "Terms & Conditions — Orbit Works" };

export default function TermsPage() {
  return (
    <>
      <SiteNav />
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>
          <h1>Terms & Conditions</h1>
          <p>Last updated: July 2026 · Demo content — replace with your real terms.</p>
        </div>
      </div>
      <div className="wrap page-body">
        <h2>Working with us</h2>
        <p>
          These terms cover any project agreed through Orbit Works, whether a website, an app, or
          a custom software build. By confirming a project with us, you agree to the scope,
          timeline, and pricing set out in your project proposal.
        </p>

        <h2>Payments</h2>
        <ul>
          <li>Projects usually start with a deposit before work begins.</li>
          <li>Remaining balance is due at the milestones agreed in your proposal.</li>
          <li>Late payments may pause active work until resolved.</li>
        </ul>

        <h2>Revisions</h2>
        <p>
          Each project includes an agreed number of revision rounds. Extra rounds beyond that are
          quoted separately before we start on them.
        </p>

        <h2>Ownership</h2>
        <p>
          Once a project is paid in full, ownership of the final delivered files transfers to
          you. Any third-party tools, fonts, or licenses used remain subject to their own terms.
        </p>

        <a className="back-link" href="/">
          ← Back to home
        </a>
      </div>
      <SiteFooter />
    </>
  );
}
