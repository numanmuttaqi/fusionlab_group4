/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

function LLM() {
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    if (!window.chatbase || window.chatbase("getState") !== "initialized") {
      window.chatbase = (...args) => {
        if (!window.chatbase.q) {
          window.chatbase.q = [];
        }
        window.chatbase.q.push(args);
      };
      window.chatbase = new Proxy(window.chatbase, {
        get(target, prop) {
          if (prop === "q") {
            return target.q;
          }
          return (...args) => target(prop, ...args);
        },
      });
    }

    const script = document.createElement("script");
    script.src = "https://www.chatbase.co/embed.min.js";
    script.id = "3EwyeJpH31J3ZEpwE8Ef9";
    script.domain = "www.chatbase.co";
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    const handleClick = () => {
      setClickCount((prev) => {
        const newCount = prev + 1;
        if (window.chatbase) {
          if (newCount % 2 === 1) {
            window.chatbase.open();
          } else {
            window.chatbase.close();
          }
        }
        return newCount;
      });
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  return <></>;
}

export default LLM;
