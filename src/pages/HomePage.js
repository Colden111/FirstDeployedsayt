import React from "react";
import "./HomePage.css";

function HomePage() {
  return (
    <div className="home-page">
      <section className="hero">
        <div className="container">
          <h1>Xoş gəlmisiniz Bakı 263 nömrəli məktəbə!</h1>
          <p>Müasir təhsil yanaşması ilə gələcək liderləri yetişdiririk.</p>
          <button className="btn">Daha çox öyrən</button>
        </div>
      </section>

      <section className="about">
        <div className="container">
          <h2>Haqqımızda</h2>
          <p>
            Bakı 263 nömrəli məktəb müasir təhsil metodları ilə şagirdlərimizin
            potensialını açır. Direktorumuz Nurqələm Bayramov rəhbərliyi altında
            innovativ yanaşma ilə təhsil veririk.
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
