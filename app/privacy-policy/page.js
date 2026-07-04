import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "Privacy Policy — Orbit Works" };

export default function PrivacyPage() {
  return (
    <>
      <SiteNav />
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>
          <h1>Privacy Policy</h1>
          <p>Last updated: July 2026 · Demo content — replace with your real policy.</p>
        </div>
      </div>
      <div className="wrap page-body">
        <h2>What we collect</h2>
        <p>
          When you fill out a form on this site, we collect the details you provide directly —
          your name, email address, phone number if given, and anything you write in the message
          or description field.
        </p>

        <h2>How we use it</h2>
        <ul>
          <li>To respond to enquiries, complaints, and project requests.</li>
          <li>To send you updates related to a project you've asked us about.</li>
          <li>We never sell or share your details with third parties for marketing.</li>
        </ul>

        <h2>Data retention</h2>
        <p>
          We keep enquiry records only as long as needed to resolve the request, plus a
          reasonable period for record-keeping, after which they're deleted.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask us at any time what data we hold about you, ask us to correct it, or ask us
          to delete it, by contacting support@orbitworks.studio.
        </p>

        <a className="back-link" href="/">
          ← Back to home
        </a>
      </div>
      <SiteFooter />
    </>
  );
}
