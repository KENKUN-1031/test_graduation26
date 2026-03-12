import "@/styles/globals.css";
import "@/styles/gallery-custom.css";
import Head from 'next/head';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';

export default function App({ Component, pageProps }) {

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
    main: {
      flex: 1,
      paddingTop: '70px', 
      minHeight: '100vh',
    },
  };

  return (
    <div style={CSS.app}>
      <Head>
        <title>土曜オンライン卒業サプライズ</title>
      </Head>
      <Header />
      <main style={CSS.main}>
        <Component {...pageProps} />
      </main>
      <Footer />
    </div>
  );
}
