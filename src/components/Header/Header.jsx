import React from 'react';
import Navigation from './Navigation';
import Link from 'next/link';

const CSS = {
  header: {
    fontFamily: 'ten-mincho, Arial, Helvetica, sans-serif',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'end',
    height: '70px',
    padding: '20px 20px 0px',
    borderBottom: '1px solid #eaeaea',
    backgroundColor: '#fff',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
  },
  logo: {
    fontSize: '24px',
    color: '#333',
  }
};

export default function Header() {
  return (
    <header style={CSS.header}>
      <Link href="/">
        <div style={CSS.logo}>THANK YOU!!</div>
      </Link>
      <Navigation />
    </header>
  );
}
