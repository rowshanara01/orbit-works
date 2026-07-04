import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="logo" style={{ marginBottom: 14 }}>
              <svg viewBox="0 0 40 40" fill="none" style={{ width: 26, height: 26 }}>
                <circle cx="20" cy="20" r="3.4" fill="#00D9C0" />
                <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#FFB347" strokeWidth="1.6" />
                <ellipse
                  cx="20"
                  cy="20"
                  rx="7"
                  ry="18"
                  stroke="#00D9C0"
                  strokeWidth="1.6"
                  transform="rotate(45 20 20)"
                />
              </svg>
              ORBIT WORKS
            </div>
            <p style={{ color: "var(--muted)", fontSize: 13.5, maxWidth: 260 }}>
              Turning ideas into digital reality — websites, apps and software for founders who
              want it done properly.
            </p>
          </div>
          <div>
            <h5>Contact Us</h5>
            <p style={{ color: "var(--muted)", fontSize: 13.5, marginBottom: 10, lineHeight: 1.7 }}>
              12 Riverside Lane
              <br />
              Remote-first studio
            </p>
            <a href="mailto:support@orbitworks.studio">support@orbitworks.studio</a>
          </div>
          <div>
            <h5>Quick Links</h5>
            <Link href="/about">About Us</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
            <Link href="/payment-refund">Payment & Refund</Link>
          </div>
          <div>
            <h5>Follow Us</h5>
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Dribbble</a>
            <a href="#">YouTube</a>
          </div>
        </div>
        <div className="company-bar">
          <span>Company Reg. Number: 00000000</span>
          <span>Company type: Private Limited Company</span>
          <span>Nature of business (SIC): 62012</span>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Orbit Works Studio</span>
          <span>Design demo — original content, not affiliated with any other studio</span>
        </div>
      </div>
    </footer>
  );
}
