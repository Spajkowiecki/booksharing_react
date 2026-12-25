import { Link, NavLink } from "react-router-dom";
import Icon from "../Icon/Icon";
import styles from "./Navigation.module.scss";

// function Navigation({ isLoggedIn, className }) {
//   return (
//     <nav>
//       <ul className={`${styles.navigation} ${className || ""}`}>

//         {isLoggedIn ? (
//           <>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/myBooks"
//                 end
//               >
//                 <Icon iconName="book" />
//                 My Books
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/mySharings"
//                 end
//               >
//                 <Icon iconName="loop2" />
//                 My Sharings
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/favorites"
//                 end
//               >
//                 <Icon iconName="heart" />
//                 Favorites
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/profile"
//                 end
//               >
//                 <Icon iconName="user" />
//                 Profile
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/settings"
//                 end
//               >
//                 <Icon iconName="cog" />
//                 Settings
//               </NavLink>
//             </li>
//           </>
//         ) : (
//           <>
//             <li>
//               <NavLink
//                 className={({ isActive }) =>
//                   `${styles.link} ${isActive ? styles.active : ""}`
//                 }
//                 to="/about"
//                 end
//               >
//                 <Icon iconName="info" />
//                 About
//               </NavLink>
//             </li>
//           </>
//         )}
//       </ul>
//     </nav>
//   );
// }

// export default Navigation;
import React from "react";

const Navigation = ({ vertical }) => {
  return (
    <nav className={styles.nav}>
      <ul className={`${styles.list} ${vertical ? styles.vertical : ""}`}>
        <li>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
            to="/"
            end
          >
            <Icon options={{ fill: "currentColor" }} iconName="home" />
            Strona główna
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.active : ""}`
            }
            to="/catalogue"
            end
          >
            <Icon
              options={{
                stroke: "currentColor",
              }}
              iconName="search"
            />
            Katalog
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
