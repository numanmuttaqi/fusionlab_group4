/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */

import React, { useState } from "react";

function NavItem(props) {
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => {
    setOpen(!open);
  };

  const closeDropdown = () => {
    setOpen(false);
  };

  return (
    <li className="nav-item">
      <a href="#" className="icon-button" onClick={toggleDropdown}>
        <img src={props.icon} alt="icon" className="nav-icon" />
      </a>

      <ul className={`dropdown ${open ? "open" : ""}`}>{props.children}</ul>
    </li>
  );
}

export default NavItem;
