import "./App.css";
import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaMapMarkerAlt,
  FaTiktok,
  FaTimes,
  FaWhatsapp,
} from "react-icons/fa";
import va from "@vercel/analytics";
import logo from "./assets/naels-logo.png";

const branches = [
  {
    name: "Tebet",
    phone: "6285183673980",
    location:
      "https://www.google.com/maps/place/Jl.+Pal+Batu+1+No.39,+RT.4%2FRW.4,+Menteng+Dalam,+Kec.+Tebet,+Kota+Jakarta+Selatan,+Daerah+Khusus+Ibukota+Jakarta+12870/@-6.227765,106.8443363,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f3921748e01d:0x54c60c14d125da02!8m2!3d-6.227765!4d106.846525!16s%2Fg%2F11csgfb3y_",
  },
  {
    name: "Cilandak",
    phone: "6285128023826",
    location: "https://maps.app.goo.gl/5332uGpMW1znsqFu8",
  },
  {
    name: "Condet",
    phone: "6285121579595",
    location: "https://maps.app.goo.gl/F2irYgdPZauDN1ZY9",
  },
  {
    name: "Pasar Santa",
    phone: "6285889006958",
    location: "https://maps.app.goo.gl/io7izM4dZWSWKnfm8",
  },
  {
    name: "Benhil",
    phone: "6287825492053",
    location: "https://maps.app.goo.gl/NWEcNaqHqFFfFv3w7?g_st=ic",
  },
  {
    name: "Depok",
    phone: "6285121102956",
    location: "https://maps.app.goo.gl/QMxF3d2MEBzrzTGt8?g_st=ic",
  },
  {
    name: "Bekasi",
    phone: "6281917639594",
    location: "https://maps.app.goo.gl/jH6AvieSjj2zxLHS9?g_st=iw",
  },
  {
    name: "Cibubur",
    phone: "6285121115816",
    location: "https://g.co/kgs/bcfxDr5",
  },
  {
    name: "Bintaro",
    phone: "6281809871183",
    location: "https://maps.app.goo.gl/FMhYHsbAuNrXevL9A",
  },
  {
    name: "Bogor",
    phone: "6287877138817",
    location: "https://maps.app.goo.gl/4WVXsFKuZg4TYULa7?g_st=ic",
  },
  {
    name: "Kelapa Gading",
    phone: "6285111240358",
    location: "https://maps.app.goo.gl/pihC2eUdvH5jyXsVA",
  },
  {
    name: "Meruya",
    phone: "62895328268296",
    location: "https://maps.app.goo.gl/8EyG7RKVdTYuSJkNA",
  },
];

function App() {
  const [activeAction, setActiveAction] = useState(null);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setActiveAction(null);
    };

    document.body.style.overflow = activeAction ? "hidden" : "";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeAction]);

  const openLocations = (action) => {
    setActiveAction(action);
    va.track(action === "book" ? "Open booking branches" : "Open locations");
  };

  const actionLabel =
    activeAction === "book" ? "Book via WhatsApp" : "Open in Maps";

  return (
    <main className="app-shell">
      <section className="profile" aria-labelledby="tagline">
        <img className="logo" src={logo} alt="Naels Mates" />
        <p id="tagline">your nails soulmate</p>

        <div className="actions">
          <button
            className="action action-primary"
            type="button"
            onClick={() => openLocations("book")}
          >
            <FaWhatsapp aria-hidden="true" /> Book appointment
          </button>
          <button
            className="action"
            type="button"
            onClick={() => openLocations("location")}
          >
            <FaMapMarkerAlt aria-hidden="true" /> Find a studio
          </button>
        </div>

        <a
          className="social-link"
          href="https://www.tiktok.com/@naelsmates"
          target="_blank"
          rel="noreferrer"
          onClick={() => va.track("Social Media", { platform: "Tiktok" })}
          aria-label="Follow Naels Mates on TikTok"
        >
          <FaTiktok aria-hidden="true" /> @naelsmates
        </a>
      </section>

      {activeAction && (
        <div
          className="sheet-backdrop"
          role="presentation"
          onMouseDown={() => setActiveAction(null)}
        >
          <section
            className="location-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sheet-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="sheet-handle" aria-hidden="true" />
            <div className="sheet-header">
              <div>
                <p>Choose your studio</p>
                <h2 id="sheet-title">
                  {activeAction === "book"
                    ? "Book appointment"
                    : "Find a studio"}
                </h2>
              </div>
              <button
                className="close-button"
                type="button"
                onClick={() => setActiveAction(null)}
                aria-label="Close"
                autoFocus
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            <div className="branch-grid">
              {branches.map((branch, index) => {
                const href =
                  activeAction === "book"
                    ? `https://api.whatsapp.com/send/?phone=${branch.phone}`
                    : branch.location;

                return (
                  <a
                    className="branch-card"
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    key={branch.name}
                    onClick={() =>
                      va.track(
                        activeAction === "book"
                          ? "Book Appointment"
                          : "View Location",
                        { branch: branch.name },
                      )
                    }
                  >
                    <span className="branch-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <strong>{branch.name}</strong>
                      <small>{actionLabel}</small>
                    </span>
                    <FaArrowRight aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
