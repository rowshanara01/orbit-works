import Link from "next/link";

export default function SiteNav() {
  return (
    <nav>
      <div className="wrap">
        <Link href="/" className="logo">
          <svg viewBox="0 0 40 40" fill="none">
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
        </Link>
        <Link href="/#contact" className="nav-cta">
          Start a Project
        </Link>
      </div>
    </nav>
  );
}
