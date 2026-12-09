import Link from "next/link";

export function SiteHeader({ active }: { active?: "home" | "learn" | "resources" }) {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          VedaJyoti
        </Link>
        <nav className="nav">
          <Link href="/" className={active === "home" ? "active" : ""}>
            Home
          </Link>
          <Link href="/learn" className={active === "learn" ? "active" : ""}>
            Learn
          </Link>
          <Link href="/resources" className={active === "resources" ? "active" : ""}>
            Resources
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container">© 2026 VedaJyoti Clone | Educational Use Only</div>
    </footer>
  );
}
