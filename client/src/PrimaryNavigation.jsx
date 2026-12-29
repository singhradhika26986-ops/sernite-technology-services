import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navigation = [
  ['/about', 'About'],
  ['/services', 'Services'],
  ['/industries', 'Industries'],
  ['/portfolio', 'Portfolio'],
  ['/blog', 'Insights'],
  ['/careers', 'Careers'],
  ['/search', 'Search']
];

export default function PrimaryNavigation() {
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const { pathname, search } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname, search]);

  useEffect(() => {
    if (!open) return;
    function handleKey(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function handlePointer(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handlePointer);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointer);
    };
  }, [open]);

  return <header className="header" ref={header}>
    <div className="wrap nav">
      <Link className="brand" to="/" aria-label="Sernite home">
        <span className="mark" aria-hidden="true">S</span>Sernite<span className="brand-dot" aria-hidden="true">.</span>
      </Link>
      <button ref={toggle} className="menu" type="button" aria-expanded={open}
        aria-controls="primary-navigation" onClick={() => setOpen(value => !value)}>
        {open ? 'Close menu' : 'Menu'}
      </button>
      <nav id="primary-navigation" className={open ? 'links open' : 'links'} aria-label="Main navigation">
        {navigation.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
        <Link className="button small" to="/quote" onClick={() => setOpen(false)}>Request a quote <span aria-hidden="true">↗</span></Link>
      </nav>
    </div>
  </header>;
}
