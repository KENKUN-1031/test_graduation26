import React from 'react';

const CSS = {
  footer: {
    padding: '30px 20px',
    backgroundColor: '#fff',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderTop: '1px solid #eaeaea',
    zIndex: 100
  },
  text: {
    fontSize: '14px',
    color: '#666',
  }
};

export default function Footer() {
  return (
    <footer style={CSS.footer}>
      <p style={CSS.text}>24 土曜オンラインスクール</p>
    </footer>
  );
}
