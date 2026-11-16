import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { Helmet } from "react-helmet";
import { Analytics } from "@vercel/analytics/react";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <Helmet>
      <title>Naels Mates — Your Nails Soulmate</title>
      <meta
        name="description"
        content="Book your next nail appointment at one of 12 Naels Mates studios across Greater Jakarta."
      />
      <meta name="theme-color" content="#f5f0e6" />
      <meta property="og:title" content="Naels Mates — Your Nails Soulmate" />
      <meta property="og:type" content="website" />
      <meta
        property="og:description"
        content="Playful nail sets, clean details, and your next fresh manicure at Naels Mates."
      />
      <meta property="og:url" content="https://naels.vercel.app/" />
    </Helmet>
    <App />
    <Analytics />
  </React.StrictMode>
);
