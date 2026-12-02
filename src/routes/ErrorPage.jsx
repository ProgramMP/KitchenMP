import { useDispatch } from "react-redux";
import { Link, isRouteErrorResponse, useRouteError } from "react-router-dom";
import { menuActions } from "../Store/Sandwich";
import MenuBar from "../components/MenuBar";
import Footer from "../components/Footer/Footer";
import restourant from "../assets/restourant.jpg";
import classes from "./ErrorPage.module.css";

export default function ErrorPage() {
  const error = useRouteError();
  const dispatch = useDispatch();

  let code = "Oops";
  let title = "Something Went Wrong!";
  let message =
    "An unexpected error occurred in our kitchen. Please try again in a moment or head back to the home page.";

  if (isRouteErrorResponse(error)) {
    code = error.status;
    if (error.status === 404) {
      title = "Page Not Found";
      message =
        "Looks like this dish isn't on our menu. The page you are looking for doesn't exist or has been moved.";
    } else if (error.data?.message) {
      message = error.data.message;
    }
  }

  return (
    <>
      <MenuBar />
      <div onClick={() => dispatch(menuActions.hideMenu())}>
        <main className={classes.error}>
          <img
            src={restourant}
            alt="Modern minimalist restaurant interior"
            className={classes.errorImage}
          />
          <div className={classes.overlay} />
          <div className={classes.content}>
            <h1 className={classes.title}>
              <div className={classes.code}>{code}</div>
              <div>{title}</div>
            </h1>
            <p className={classes.message}>{message}</p>
            <div className={classes.buttons}>
              <Link
                to="/home"
                className={`${classes.button} ${classes.primaryBtn}`}
              >
                Back to Home
              </Link>
              <Link
                to="/menu"
                className={`${classes.button} ${classes.secondaryBtn}`}
              >
                View Menu
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
