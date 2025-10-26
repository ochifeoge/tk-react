import React from "react";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <Link to={"/"}>Home</Link>
      <Link to={"/register"}>Sign up</Link>
      <Link to={"/login"}>Login</Link>
    </nav>
  );
};

export default Navbar;
