import { Logo } from "./Logo";
import { MotionToggle } from "./MotionToggle";
import { nav, cta } from "@/content/copy";

export function Nav() {
  return (
    <header className="nav">
      <Logo />
      <nav aria-label="Main">
        <ul className="nav-links">
          {nav.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
        </ul>
      </nav>
      <div className="nav-right">
        <MotionToggle className="hide-sm" />
        <details className="nav-menu">
          <summary>Menu</summary>
          <ul>{nav.links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}<li className="menu-toggle"><MotionToggle /></li></ul>
        </details>
        <a className="btn btn-volt" href="/#book" data-book>{cta.nav}</a>
      </div>
    </header>
  );
}
