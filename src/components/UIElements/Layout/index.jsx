import Navbar from "../Navbar";
import styles from "./layout.module.scss";

const Layout = ({ children }) => {
  return (
    <div className={styles.layoutContainer}>
      <div className={styles.navbarWrapper}>
        <Navbar />
      </div>
      <div className={styles.childwrapper}>{children}</div>
    </div>
  );
};

export default Layout;
