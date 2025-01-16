/* eslint-disable react/prop-types */

import { Link } from "react-router-dom";

function DropdownItem(props, closeDropdown) {
  return (
    <li className="dropdownItem">
      {/* Using Link component here for navigation */}
      <Link to={props.to} className="menu-item" onClick={closeDropdown}>
        <span className="nav-button" style={{ color: "white" }}>
          <img src={props.leftIcon} alt="icon" className="nav-icon" />
        </span>
        {props.children}
      </Link>
    </li>
  );
}

export default DropdownItem;
