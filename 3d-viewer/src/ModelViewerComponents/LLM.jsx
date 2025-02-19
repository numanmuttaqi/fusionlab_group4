/* eslint-disable no-unused-vars */
import { useEffect } from "react";

function LLM() {
  useEffect(() => {
    // Create and append the script to the document body
    const onLoad = function () {
      const script = document.createElement("script");
      script.src = "https://www.chatbase.co/embed.min.js";
      script.id = "3EwyeJpH31J3ZEpwE8Ef9";
      script.domain = "www.chatbase.co";
      document.body.appendChild(script);
    };

    // Load the script on component mount
    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad);
    }

    // Clean up the event listener on unmount
    return () => {
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return <></>;
}

export default LLM;
