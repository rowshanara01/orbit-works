import SiteNav from "../components/SiteNav";
import SiteFooter from "../components/SiteFooter";

export const metadata = { title: "Payment & Refund Policy — Orbit Works" };

export default function PaymentRefundPage() {
  return (
    <>
      <SiteNav />
      <div className="page-hero">
        <div className="wrap">
          <div className="eyebrow">Legal</div>
          <h1>Payment & Refund Policy</h1>
          <p>Last updated: July 2026 · Demo content — replace with your real policy.</p>
        </div>
      </div>
      <div className="wrap page-body">
        <h2>Deposits</h2>
        <p>
          Projects begin with a non-refundable deposit, which covers initial planning, design
          direction, and time reserved on our schedule.
        </p>

        <h2>Milestone payments</h2>
        <p>
          Remaining payments are split across agreed milestones. Work on the next stage begins
          once the current milestone payment is received.
        </p>

        <h2>Refunds</h2>
        <ul>
          <li>Work already delivered and approved is non-refundable.</li>
          <li>If a project is cancelled before a milestone is delivered, that milestone's payment is refunded minus time already spent.</li>
          <li>Refund requests are reviewed within 5 working days of the request.</li>
        </ul>

        <h2>Disputes</h2>
        <p>
          If something doesn't feel right about a charge, contact support@orbitworks.studio
          first — most issues get resolved without needing a formal dispute.
        </p>

        <a className="back-link" href="/">
          ← Back to home
        </a>
      </div>
      <SiteFooter />
    </>
  );
}
