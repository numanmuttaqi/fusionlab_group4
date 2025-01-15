/* eslint-disable no-unused-vars */
/* eslint-disable no-undef */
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
        {props.icon}
      </a>

      {open && props.children}
    </li>
  );
}

export default NavItem;
