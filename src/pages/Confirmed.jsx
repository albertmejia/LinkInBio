import React from "react";
import { Link } from "react-router-dom";
import HomeCSS from "../css/Home.module.css";

function Confirmed() {
  return (
    <main>
      <p>Thanks for confirming.</p>
      <Link to="/" className={HomeCSS.confirmEmailBackLink}>
        ← Get me out of here. (back 🏠)
      </Link>
    </main>
  );
}

export default Confirmed;
