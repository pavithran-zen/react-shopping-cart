// import { NavLink } from "react-router-dom";
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";

// const Navbar = () => {
//   const { cart } = useContext(CartContext);

//   return (
//     <nav>
//       <h2>Amazon</h2>
//       <NavLink to="/">Products</NavLink>
//       {" | "}
//       <NavLink to="/cart">Cart ({cart.length})</NavLink>
//     </nav>
//   );
// };

// export default Navbar;





import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = ({ search, setSearch }) => {
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <h2>amazon</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/cart">
          Cart ({totalItems})
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
