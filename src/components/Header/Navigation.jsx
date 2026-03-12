import React from 'react';

const CSS = {
  nav: {
    display: 'flex',
    gap: '25px',
  },
  navItem: {
    cursor: 'pointer',
    fontSize: '20px',
    color: '#666',
    textDecoration: 'none',
    fontWeight: '400',
  }
};

export default function Navigation() {
  return (
    <nav style={CSS.nav}>
      <a href="/tsubotsubo" style={CSS.navItem}>Tsubotsubo</a>
      <a href="/kawasuke" style={CSS.navItem}>Kawasuke</a>
    </nav>
  );
}
