import React, { useState } from "react";
import "./Header.css";

function Header() {
  const [counter, setCounter] = useState(0);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Bakı 263 nömrəli məktəb</h1>
            <p>Müasir təhsil üçün</p>
            <button onClick={() => setCounter(counter + 1)}>
              Sayğac: {counter}
            </button>
          </div>
          <nav className="nav">
            <a href="#home">Ana səhifə</a>
            <a href="#about">Haqqımızda</a>
            <a href="#news">Xəbərlər</a>
            <a href="#contact">Əlaqə</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
