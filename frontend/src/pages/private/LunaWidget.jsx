
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLocation, useNavigate } from "react-router-dom";
import "../../styles/lunaWidget.css";

const LunaWidget = () => {
  const [showMessage, setShowMessage] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowMessage(true);
    }, 30000);

    return () => clearTimeout(timer);
  }, []);

  if (location.pathname === "/luna") return null;

  return createPortal(
    <div className="luna-widget">

      {showMessage && (
        <div className="luna-floating-message">
          <button
            className="luna-message-close"
            onClick={() => setShowMessage(false)}
            aria-label="Dismiss Luna message"
          >
            ×
          </button>

          <button
            className="luna-message-content"
            onClick={() => navigate("/luna")}
          >
            <span className="luna-message-name">
              luna <span>✦</span>
            </span>

            <span className="luna-message-text">
              Hey, how are you feeling today?
            </span>
          </button>
        </div>
      )}

      <button
        className="luna-widget-trigger"
        onClick={() => setShowMessage((prev) => !prev)}
        aria-label="Toggle Luna message"
        aria-expanded={showMessage}
      >
        <svg
          width="23"
          height="23"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M20.3 15.4A8.5 8.5 0 0 1 8.6 3.7
               8.5 8.5 0 1 0 20.3 15.4Z"
            fill="currentColor"
          />
        </svg>
      </button>

    </div>,
    document.body
  );
};

export default LunaWidget;
