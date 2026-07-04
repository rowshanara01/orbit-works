"use client";

import { useEffect } from "react";

const MARKUP = `

<div id="preloader">
  <div class="pre-orbit">
    <svg viewBox="0 0 120 120">
      <circle class="pre-ring" cx="60" cy="60" r="50"/>
      <circle class="pre-ring active" cx="60" cy="60" r="36"/>
      <circle class="pre-core" cx="60" cy="60" r="7"/>
    </svg>
  </div>
  <div class="pre-text">Entering <span>Orbit</span></div>
  <div class="pre-bar"><div class="pre-bar-fill"></div></div>
</div>

<nav>
  <div class="wrap">
    <div class="logo">
      <svg viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="3.4" fill="#00D9C0"/>
        <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#FFB347" stroke-width="1.6"/>
        <ellipse cx="20" cy="20" rx="7" ry="18" stroke="#00D9C0" stroke-width="1.6" transform="rotate(45 20 20)"/>
      </svg>
      ORBIT WORKS
    </div>
    <a class="nav-cta" href="#contact">Start a Project</a>
  </div>
</nav>

<section class="hero">
  <div class="orbit-field">
    <svg viewBox="0 0 640 640">
      <g class="orbit-anim">
        <ellipse class="ring" cx="320" cy="320" rx="280" ry="280"/>
        <circle class="node amber" cx="320" cy="40" r="6"/>
      </g>
      <g class="orbit-anim rev">
        <ellipse class="ring" cx="320" cy="320" rx="200" ry="200"/>
        <circle class="node" cx="120" cy="320" r="5"/>
      </g>
      <g class="orbit-anim">
        <ellipse class="ring" cx="320" cy="320" rx="120" ry="120"/>
        <circle class="node amber" cx="440" cy="320" r="4"/>
      </g>
      <circle cx="320" cy="320" r="14" fill="#00D9C0" opacity="0.9"/>
    </svg>
  </div>
  <div class="wrap hero-inner">
    <div class="eyebrow">Product & Software Studio</div>
    <div class="price-tag">Projects start from <b>£210</b></div>
    <h1>Ideas deserve a <span>proper</span> launch.</h1>
    <p>We design and build websites, apps and SaaS products for founders and teams who'd rather ship something solid than something fast and forgettable.</p>
    <a class="btn-primary" href="#services">See what we build →</a>

    <div class="badges">
      <div class="badge reveal"><div class="ic">🛰️</div><div class="t">Built to last</div><div class="s">No shortcuts in the code</div></div>
      <div class="badge reveal"><div class="ic">⚡</div><div class="t">Genuinely fast</div><div class="s">Sub-second load targets</div></div>
      <div class="badge reveal"><div class="ic">📐</div><div class="t">Every screen size</div><div class="s">Designed mobile-first</div></div>
      <div class="badge reveal"><div class="ic">🎧</div><div class="t">Real humans</div><div class="s">A person replies, not a bot</div></div>
    </div>
  </div>
</section>

<section class="stats-strip">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Track Record</div>
      <h2>Work that holds up after launch</h2>
      <p>We measure success by what still works six months later, not just what looked good in the demo.</p>
    </div>
    <div class="stat-grid">
      <div class="stat-big">
        <div class="num">640+</div>
        <div class="lbl">Websites shipped</div>
        <div class="d">From single-page brand sites to full custom platforms, built on modern stacks.</div>
      </div>
      <div class="stat-big">
        <div class="num">180+</div>
        <div class="lbl">Apps shipped</div>
        <div class="d">Native and cross-platform apps for iOS, Android and everything in between.</div>
      </div>
    </div>
    <div class="mini-grid">
      <div><div class="mh">Fixed timelines</div><div class="ms">Clear milestones, no drift</div></div>
      <div><div class="mh">Tested before handoff</div><div class="ms">QA on every build</div></div>
      <div><div class="mh">Direct communication</div><div class="ms">You talk to the builders</div></div>
      <div><div class="mh">Clients worldwide</div><div class="ms">Remote by design</div></div>
    </div>
  </div>
</section>

<section id="services">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">What We Build</div>
      <h2>Digital work, done properly</h2>
      <p>Pick a lane below, or tell us the problem and we'll figure out the right shape for it.</p>
    </div>
    <div class="svc-grid">
      <div class="svc-card reveal"><div class="n">01</div><div class="t">Brand Websites</div><div class="tag">Design + CMS</div></div>
      <div class="svc-card reveal"><div class="n">02</div><div class="t">Online Stores</div><div class="tag">Commerce</div></div>
      <div class="svc-card reveal"><div class="n">03</div><div class="t">SaaS Products</div><div class="tag">Full Stack</div></div>
      <div class="svc-card reveal"><div class="n">04</div><div class="t">Custom Platforms</div><div class="tag">Full Stack</div></div>
      <div class="svc-card reveal"><div class="n">05</div><div class="t">iOS Apps</div><div class="tag">Native</div></div>
      <div class="svc-card reveal"><div class="n">06</div><div class="t">Android Apps</div><div class="tag">Native</div></div>
      <div class="svc-card reveal"><div class="n">07</div><div class="t">Cross-Platform Apps</div><div class="tag">iOS + Android</div></div>
      <div class="svc-card reveal"><div class="n">08</div><div class="t">Workflow Automation</div><div class="tag">AI / Scripting</div></div>
      <div class="svc-card reveal"><div class="n">09</div><div class="t">Visual Identity</div><div class="tag">Design</div></div>
    </div>

    <div class="svc-detail">
      <div>
        <span class="tag">Commerce</span>
        <h3>Online Stores</h3>
        <p style="color:var(--muted);font-size:14.5px;">Storefronts built to convert browsers into buyers, with clean checkout flows and inventory that's easy to manage yourself.</p>
        <ul>
          <li>Custom storefront build</li>
          <li>Payment gateway setup</li>
          <li>Inventory & catalogue tools</li>
          <li>Shipping & tax rules</li>
          <li>SEO-ready structure</li>
          <li>Page-speed tuning</li>
        </ul>
      </div>
      <div>
        <h4 style="font-size:13px;color:var(--muted);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">Recent builds</h4>
        <div class="work-item"><div><div class="wt">Palette & Co.</div><div class="ws">Homeware store</div></div><a class="wl" href="#">View →</a></div>
        <div class="work-item"><div><div class="wt">Fernweh Goods</div><div class="ws">Outdoor gear store</div></div><a class="wl" href="#">View →</a></div>
        <div class="work-item"><div><div class="wt">Loaf & Ledger</div><div class="ws">Bakery subscriptions</div></div><a class="wl" href="#">View →</a></div>
      </div>
    </div>

    <div class="highlight-grid">
      <div class="highlight"><div class="hi">🔒</div><div class="ht">Secure & Reliable</div><div class="hs">Security is a top priority on every build.</div></div>
      <div class="highlight"><div class="hi">⚡</div><div class="ht">High Performance</div><div class="hs">Tuned for speed and a smooth experience.</div></div>
      <div class="highlight"><div class="hi">📈</div><div class="ht">Built to Convert</div><div class="hs">Design decisions driven by what sells.</div></div>
      <div class="highlight"><div class="hi">🎧</div><div class="ht">Dedicated Support</div><div class="hs">We stay involved after launch, too.</div></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">Client Notes</div>
      <h2>What people say once it's live</h2>
      <p>A few notes from teams we've worked with recently.</p>
    </div>
    <div class="test-grid">
      <div class="test-card reveal">
        <div class="quote">"They actually pushed back on ideas that wouldn't have worked. The site converts better than our old one ever did."</div>
        <div class="who"><div class="avatar">RM</div><div><div class="n">Rhea M.</div><div class="r">Founder, retail brand</div></div></div>
      </div>
      <div class="test-card reveal">
        <div class="quote">"Fast turnaround without the corners being cut. Our app has had zero crash reports since launch."</div>
        <div class="who"><div class="avatar">DK</div><div><div class="n">Daniel K.</div><div class="r">Product lead, startup</div></div></div>
      </div>
      <div class="test-card reveal">
        <div class="quote">"Clear updates every week, no chasing needed. That alone made the project easier than any agency before."</div>
        <div class="who"><div class="avatar">SA</div><div><div class="n">Sara A.</div><div class="r">Operations manager</div></div></div>
      </div>
    </div>
  </div>
</section>

<section id="contact">
  <div class="wrap">
    <div class="sec-head">
      <div class="eyebrow">We Care About You</div>
      <h2>Support & Enquiries</h2>
      <p>Got a concern, a complaint, or just a question? Send it over and our team will get back to you within 2 working days.</p>
    </div>
    <div class="contact-wrap">
      <div class="contact-side">
        <div class="card"><h4>We're here to help</h4><p>Every request gets read by a real person and answered within 2 working days.</p></div>
        <div class="card"><h4>Private & secure</h4><p>Your details are only used to respond to you — never shared or sold.</p></div>
        <div class="card"><h4>Quick response</h4><p>support@orbitworks.studio<br>For anything urgent.</p></div>
      </div>
      <form onsubmit="event.preventDefault(); alert('Demo form — not connected to a backend.');">

        <div class="field">
          <label>1. Request type *</label>
          <div class="toggle-group">
            <button type="button" class="toggle-btn active" data-toggle="type">Complaint</button>
            <button type="button" class="toggle-btn" data-toggle="type">Query</button>
          </div>
        </div>

        <div class="row2">
          <div class="field"><label>2. Full name *</label><input type="text" placeholder="Your full name" required></div>
          <div class="field"><label>3. Email address *</label><input type="email" placeholder="you@company.com" required></div>
        </div>

        <div class="field">
          <label>4. Preferred contact method *</label>
          <div class="toggle-group">
            <button type="button" class="toggle-btn active" data-toggle="method">Email</button>
            <button type="button" class="toggle-btn" data-toggle="method">Phone</button>
          </div>
        </div>

        <div class="field">
          <label>5. Phone number</label>
          <div class="phone-row">
            <span class="phone-code">🇬🇧 +44 ▾</span>
            <input type="tel" placeholder="7xxx xxxxxx">
          </div>
        </div>

        <div class="field"><label>6. Description *</label><textarea placeholder="Tell us what's going on — as much detail as helps"></textarea></div>

        <div class="field">
          <label>7. Attachments (optional)</label>
          <div class="dropzone">
            <div class="dz-icon">📎</div>
            <div class="dz-text">Drag & drop files here, or click to browse</div>
            <div class="dz-sub">Max 5 files • Max total size 24 MB · JPG, PNG, WEBP, MP4, MOV, PDF, DOC, DOCX</div>
          </div>
        </div>

        <button class="submit-btn" type="submit">Submit request</button>
        <div class="form-note">Protected by reCAPTCHA · By submitting you agree to our Privacy Policy & Terms. You'll get a confirmation email right after.</div>
      </form>
    </div>
  </div>
</section>

<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <div class="logo" style="margin-bottom:14px;">
          <svg viewBox="0 0 40 40" fill="none" style="width:26px;height:26px;">
            <circle cx="20" cy="20" r="3.4" fill="#00D9C0"/>
            <ellipse cx="20" cy="20" rx="18" ry="7" stroke="#FFB347" stroke-width="1.6"/>
            <ellipse cx="20" cy="20" rx="7" ry="18" stroke="#00D9C0" stroke-width="1.6" transform="rotate(45 20 20)"/>
          </svg>
          ORBIT WORKS
        </div>
        <p style="color:var(--muted);font-size:13.5px;max-width:260px;">Turning ideas into digital reality — websites, apps and software for founders who want it done properly.</p>
      </div>
      <div>
        <h5>Contact Us</h5>
        <p style="color:var(--muted);font-size:13.5px;margin-bottom:10px;line-height:1.7;">12 Riverside Lane<br>Remote-first studio</p>
        <a href="mailto:support@orbitworks.studio">support@orbitworks.studio</a>
      </div>
      <div>
        <h5>Quick Links</h5>
        <a href="/about">About Us</a>
        <a href="/privacy-policy">Privacy Policy</a>
        <a href="/terms">Terms & Conditions</a>
        <a href="/payment-refund">Payment & Refund</a>
      </div>
      <div>
        <h5>Follow Us</h5>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
        <a href="#">Dribbble</a>
        <a href="#">YouTube</a>
      </div>
    </div>
    <div class="company-bar">
      <span>Company Reg. Number: 00000000</span>
      <span>Company type: Private Limited Company</span>
      <span>Nature of business (SIC): 62012</span>
    </div>
    <div class="foot-bottom">
      <span>© 2026 Orbit Works Studio</span>
      <span>Design demo — original content, not affiliated with any other studio</span>
    </div>
  </div>
</footer>

<button class="chat-bubble" type="button" title="Chat with us">💬</button>


`;

export default function Home() {
  useEffect(() => {
    const pre = document.getElementById("preloader");
    const timer = setTimeout(() => {
      if (pre) pre.classList.add("hide");
    }, 2500);

    const reveals = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    reveals.forEach((el) => io.observe(el));

    const toggleGroups = document.querySelectorAll(".toggle-group");
    const handlers = [];
    toggleGroups.forEach((group) => {
      const handler = (e) => {
        const btn = e.target.closest(".toggle-btn");
        if (!btn) return;
        group.querySelectorAll(".toggle-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      };
      group.addEventListener("click", handler);
      handlers.push([group, handler]);
    });

    return () => {
      clearTimeout(timer);
      io.disconnect();
      handlers.forEach(([group, handler]) => group.removeEventListener("click", handler));
    };
  }, []);

  return <div dangerouslySetInnerHTML={{ __html: MARKUP }} />;
}
