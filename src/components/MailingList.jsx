import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HomeCSS from "../css/Home.module.css";

function MailingList() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKitSubscriptionComplete = (event) => {
      if (event.detail?.uid === "cf970fa2cb") {
        navigate("/confirm-email");
      }
    };

    document.addEventListener("ckjs:submission:complete", handleKitSubscriptionComplete);
    const kitScript = document.createElement("script");
    kitScript.src = "https://f.convertkit.com/ckjs/ck.5.js";
    kitScript.async = true;
    document.head.appendChild(kitScript);

    return () => {
      document.removeEventListener("ckjs:submission:complete", handleKitSubscriptionComplete);
      kitScript.remove();
    };
  }, [navigate]);

  return (
    <section className={HomeCSS.mailingList} aria-label="Mailing list">
      <div className={HomeCSS.mailingListLabel}>Mail</div>
      <div>
        <form
          action="https://app.kit.com/forms/10402891/subscriptions"
          className="seva-form formkit-form"
          method="post"
          data-sv-form="10402891"
          data-uid="cf970fa2cb"
          data-format="inline"
          data-version="5"
          min-width="400 500 600 700 800"
          data-options={JSON.stringify({
            settings: {
              after_subscribe: {
                action: "message",
                success_message: "🤝 check your email to confirm your subscription.",
                redirect_url: "",
              },
              analytics: {
                google: null,
                fathom: null,
                facebook: null,
                segment: null,
                pinterest: null,
                sparkloop: null,
                googletagmanager: null,
              },
              modal: {
                trigger: "timer",
                scroll_percentage: null,
                timer: 5,
                devices: "all",
                show_once_every: 15,
              },
              powered_by: {
                show: true,
                url: "https://kit.com/features/forms?utm_campaign=poweredby&utm_content=form&utm_medium=referral&utm_source=dynamic",
              },
              recaptcha: {
                enabled: true,
              },
              return_visitor: {
                action: "show",
                custom_content: "",
              },
              slide_in: {
                display_in: "bottom_right",
                trigger: "timer",
                scroll_percentage: null,
                timer: 5,
                devices: "all",
                show_once_every: 15,
              },
              sticky_bar: {
                display_in: "top",
                trigger: "timer",
                scroll_percentage: null,
                timer: 5,
                devices: "all",
                show_once_every: 15,
              },
            },
            version: "5",
          })}
        >
          <ul
            className={HomeCSS.mailingListErrors}
            data-element="errors"
            data-group="alert"
            aria-live="polite"
          />
          <div
            data-element="fields"
            data-stacked="false"
            className={`seva-fields formkit-fields ${HomeCSS.mailingListFields}`}
          >
            <div className={`formkit-field ${HomeCSS.mailingListField}`}>
              <input
                className={`${HomeCSS.mailingListInput} formkit-input`}
                name="email_address"
                aria-label="Email Address"
                placeholder="Email Address"
                required
                type="email"
              />
            </div>
            <button
              className={`${HomeCSS.mailingListSubmit} formkit-submit`}
              data-element="submit"
              type="submit"
            >
              <span>Subscribe</span>
            </button>
          </div>
        </form>
        <p className={HomeCSS.mailingListDescription}>
          Join the list for new music, mixes, and occasional updates. No spam, just a
          direct line to stay connected beyond the algorithm.
        </p>
        <a
          className={HomeCSS.mailingListPoweredBy}
          href="https://kit.com/features/forms?utm_campaign=poweredby&utm_content=form&utm_medium=referral&utm_source=dynamic"
          target="_blank"
          rel="nofollow noopener noreferrer"
        >
          Built with Kit
        </a>
      </div>
    </section>
  );
}

export default MailingList;
