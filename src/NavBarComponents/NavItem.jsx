/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import React, { useState } from "react";

function NavItem(props) {
  const [open, setOpen] = useState(false);

  const handleMouseEnter = () => {
    setOpen(true);
  };

  const handleMouseLeave = () => {
    setOpen(false);
  };

  const closeDropdown = () => {
    setOpen(false);
  };

  return (
    <li className="nav-item">
      <a href="#" className="icon-button" onMouseEnter={handleMouseEnter}>
        <img src={props.icon} alt="icon" className="nav-icon" />
      </a>

      <ul
        className={`dropdown ${open ? "open" : ""}`}
        onMouseLeave={handleMouseLeave}
      >
        {props.children}
      </ul>
    </li>
  );
}

export default NavItem;
