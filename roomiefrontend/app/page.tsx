import Link from "next/link";
import { BrandLink } from "@/components/BrandLink";

export default function Home() {
  return (
    <>
      <header className="site-header site-width">
        <BrandLink />
        <nav aria-label="Main navigation" className="site-nav">
          <Link href="/login">Log in</Link>
          <Link href="/register" className="btn btn-primary">Create account</Link>
        </nav>
      </header>
      <main>
        <section className="hero site-width">
          <div>
            <h1 className="display">A home base for shared living.</h1>
            <p>Keep roommates on the same page about expenses, chores, and the day-to-day details of living together.</p>
            <div className="site-actions">
              <Link href="/register" className="btn btn-primary">Create account</Link>
            </div>
          </div>
        </section>
        <section className="site-section site-width">
          <div className="signup-panel">
            <h2 className="display">Get started with Roomie OS</h2>
            <div className="site-actions">
              <Link href="/register" className="btn btn-primary">Create account</Link>
              <Link href="/login" className="link">Log in</Link>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-header site-width">
        <BrandLink />
        <nav aria-label="Footer navigation" className="site-nav">
          <Link href="/login">Log in</Link>
          <Link href="/register">Create account</Link>
        </nav>
      </footer>
    </>
  );
}
