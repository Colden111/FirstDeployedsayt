import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-info">
            <h3>Bakı 263 nömrəli məktəb</h3>
            <p>Direktor: Nurqələm Bayramov</p>
            <p>Ünvan: Bakı şəhəri</p>
            <p>Telefon: +994 XX XXX XX XX</p>
          </div>
          <div className="footer-links">
            <a href="#privacy">Məxfilik siyasəti</a>
            <a href="#terms">İstifadə qaydaları</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 Bakı 263 nömrəli məktəb. Bütün hüquqlar qorunur.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
