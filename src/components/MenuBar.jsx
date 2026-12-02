import { useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { FaShoppingCart } from "react-icons/fa";
import { menuActions } from "../Store/Sandwich";
import { uiActions } from "../Store/UserProgressContext";
import Cart from "./Menu/Cart/Cart";
import Checkout from "./Menu/Cart/Chekout";
import logo from "../assets/KitchenLogo1.png";
import classes from "./MenuBar.module.css";

const links = [
  { to: "/home", label: "Home" },
  { to: "/menu", label: "Menu" },
  { to: "/reservation", label: "Reservation" },
  { to: "/contact-us", label: "Contact Us" },
];

function linkClass({ isActive }) {
  return isActive ? classes.listActive : classes.list;
}

export default function MenuBar() {
  const isMenu = useSelector((state) => state.menu.menu);
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalCartItems = items.reduce(
    (totalNumberOfItems, item) => totalNumberOfItems + item.quantity,
    0,
  );

  function handleToggleMenu() {
    dispatch(menuActions.showHideMenu());
  }

  function handleCloseMenu() {
    dispatch(menuActions.hideMenu());
  }

  function handleShowCart() {
    dispatch(menuActions.hideMenu());
    dispatch(uiActions.showCart());
  }

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 800) {
        dispatch(menuActions.hideMenu());
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  return (
    <>
      <header className={classes.main}>
        <div className={classes.wrapper}>
          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={isMenu}
            onClick={handleToggleMenu}
            className={isMenu ? classes.buttonChange : classes.button}
          >
            <div className={classes.one}></div>
            <div className={classes.two}></div>
            <div className={classes.three}></div>
          </button>

          <Link to="/home" onClick={handleCloseMenu} className={classes.logo}>
            <img className={classes.menuImg} src={logo} alt="KitchenMP logo" />
          </Link>

          <nav className={classes.nav}>
            <ul className={classes.ulist}>
              {links.map((link) => (
                <li key={link.to} className={classes.li}>
                  <NavLink className={linkClass} to={link.to}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={classes.cart}
              onClick={handleShowCart}
              aria-label={`Open cart (${totalCartItems} items)`}
            >
              <FaShoppingCart className={classes.cartIcon} />
              {totalCartItems > 0 && (
                <span className={classes.badge}>{totalCartItems}</span>
              )}
            </button>
          </nav>
        </div>

        {isMenu && (
          <ul className={classes.smenu}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  onClick={handleCloseMenu}
                  to={link.to}
                  className={linkClass}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </header>

      <Cart />
      <Checkout />
    </>
  );
}
