import useHttp from "../../hooks/useHttp";
import MenuItems from "./MenuItems";
import ErrorBlock from "../UI/ErrorBlock";
import classes from "./Menu.module.css";

const requestConfig = {};

export default function Menu() {
  const {
    data: loadedMeals,
    isLoading,
    error,
  } = useHttp("https://backend-kitchen.onrender.com/meals", requestConfig, []);

  return (
    <div className={classes.menu}>
      {isLoading ? (
        <p className={classes.fetch}>Fetching meals...</p>
      ) : error ? (
        <ErrorBlock title="Failed to fetch meals" message={error} />
      ) : (
        <div className={classes.meals}>
          {loadedMeals.map((meals) => (
            <MenuItems key={meals.id} meal={meals}></MenuItems>
          ))}
        </div>
      )}
    </div>
  );
}
