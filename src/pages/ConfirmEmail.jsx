import React from "react";
import { Link } from "react-router-dom";
import HomeCSS from "../css/Home.module.css";

function ConfirmEmail() {
  return (
    <main>
      <p>🤝 check your email to confirm your subscription.</p>
      <Link to="/" className={HomeCSS.confirmEmailBackLink}>
        ← Get me out of here. (back 🏠)
      </Link>
    </main>
  );
}

export default ConfirmEmail;
