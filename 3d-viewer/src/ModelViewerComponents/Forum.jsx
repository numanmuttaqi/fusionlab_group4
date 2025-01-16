/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import React, { useState } from "react";

function Forum(props) {
  const [open, setOpen] = useState(false);
  return (
    <div className="forum">
      <a href="" className="forum-button">
        FORUM
      </a>
    </div>
  );
}

export default Forum;
