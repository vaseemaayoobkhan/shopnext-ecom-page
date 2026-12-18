
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/globals.css";

import Navbar from "../components/Navbar";
import {CartProvider} from "../context/CartContext.js"


export default function App({ Component, pageProps }) {
  return (
    <CartProvider>

      <Navbar />
      <Component {...pageProps} />
    </CartProvider>

  );
}
