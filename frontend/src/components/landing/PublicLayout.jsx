import { useLayoutEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X } from 'lucide-react';
import Brand from './Brand';
import Footer from './Footer';
import '../../public.css';

const links = [
  ['/platform', 'Platform'],
  ['/use-cases', 'Use cases'],
  ['/governance', 'Governance'],
  ['/contact', 'Contact'],
];

const homeLinks = [
  ['#story', 'Platform'],
  ['#workflow', 'How it works'],
  ['#examples', 'Use cases'],
  ['#governance', 'Governance'],
];

function Header({ home }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const menu = useRef(null);
  useLayoutEffect(() => {
    if (open) menu.current.querySelector("a")?.focus();
  }, [open]);
  const signedIn = Boolean(localStorage.getItem('access_token'));

  return (
    <header onKeyDown={event => {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggle.current.focus();
      }
    }}>
      <div className="wrap bar">
        <Brand />
        <nav ref={menu} id="site-menu" aria-label="Main" className={open ? 'expanded' : ''}>
          {home ? homeLinks.map(([hash, name]) =>
            <a key={hash} href={hash} onClick={() => setOpen(false)}>{name}</a>
          ) : links.map(([path, name]) => <NavLink key={path} to={path}>{name}</NavLink>)}
        </nav>
        <div className="actions">
          {signedIn ? <Link to="/">Workspace</Link> : <>
            <Link to="/login">Sign in</Link>
            <Link className="primary" to="/register">Get started <ArrowRight size={16}/></Link>
          </>}
          <button className="menu-toggle" ref={toggle} aria-label="Navigation menu"
            aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
            {open ? <X/> : <Menu/>}
          </button>
        </div>
      </div>
    </header>
  );
}

export default function PublicLayout({ children }) {
  const { pathname } = useLocation();
  const main = useRef(null);
  useLayoutEffect(() => {
    const heading = main.current.querySelector('h1')?.textContent;
    document.title = pathname === '/' ? 'Cipher Analytics' : heading + ' | Cipher Analytics';
    const section = document.getElementById(window.location.hash.slice(1));
    if (section) section.scrollIntoView();
    else {
      window.scrollTo(0, 0);
      main.current.focus({ preventScroll: true });
    }
    return () => { document.title = 'Cipher Analytics'; };
  }, [pathname]);

  return (
    <div className="public-site">
      <Header key={pathname} home={pathname === "/"}/>
      <main ref={main} tabIndex={-1}>{children || <Outlet/>}</main>
      <Footer/>
    </div>
  );
}
