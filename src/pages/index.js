import React from 'react';
import Link from 'next/link'

const CSS = {
  app: {
    fontFamily: 'sans-serif',
    margin: 0,
    padding: 0,
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#E6DFD7',
  },
  mainMessage: {
    fontFamily: 'ten-mincho',
    position: "absolute",
    left: "3rem",
    bottom: "10%",
    fontSize: 'min(15rem, 12vw)',
    fontWeight: 'bold',
    Zindex: "2",
  },
  imageContainer: {
    display: 'flex',
    justifyContent: 'space-around',
    padding: '4rem',
  },
  image: {
    width: '100%',
    height: '70vh',
    objectFit: 'cover',
    borderRadius: '50%', //これなんのためにつけてる？
    WebkitMaskImage: 'radial-gradient(rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 70%)',
    maskImage: 'radial-gradient(rgb(255, 255, 255) 0%, rgba(255, 255, 255, 0) 70%)',
  },
  containerBox:{
    display: 'flex',
    flexDirection: 'column',
    gap: "4rem",
  }
};

export default function App() {
  return (
    <div>
      
      <div style={CSS.mainMessage}>
        THANK YOU!
      </div>

      <div style={CSS.imageContainer}>
        <Link style={CSS.containerBox} href="/tsubotsubo">
          <img src="/images/mentors/tsubotsubo.png" alt="つぼつぼ" style={CSS.image} />
          <div>
            -{'>'} TSUBOTSUBO
          </div>
        </Link>
        <Link style={CSS.containerBox} href="/kawasuke">
          <img src="/images/mentors/かわすけ.png" alt="かわすけ" style={CSS.image} />
          <div>
            -{'>'} KAWASUKE
          </div>
        </Link>
      </div>
    </div>
  );
}
