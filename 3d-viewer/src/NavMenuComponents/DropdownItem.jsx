/* eslint-disable react/prop-types */

import { Link } from "react-router-dom";

function DropdownItem(props) {
  return (
    <li className="dropdownItem">
      {/* Using Link component here for navigation */}
      <Link to={props.to} className="menu-item">
        <span className="icon-button" style={{ color: "white" }}>
          {props.leftIcon}
        </span>
        {props.children}
      </Link>
    </li>
  );
}

export default DropdownItem;
