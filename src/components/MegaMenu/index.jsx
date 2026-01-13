import { useState } from "react";
import styles from "./megaMenu.module.scss";

const DATA = {
  "Women Ethnic": [
    "All",
    "Women Sarees",
    "Women Kurtas & Kurtis",
    "Women Kurta Sets & Salwar Suits",
    "Ethnic Dresses",
    "Women Dress Materials",
    "Women Gowns",
    "Women Lehenga Cholis",
    "Women Leggings & Patialas",
    "Women Palazzos & Shararas",
    "Women Blouse",
    "Women Dupatta",
  ],
  "Men Top Wear": ["T-Shirts", "Casual Shirts", "Formal Shirts"],
  "Men Bottom Wear": ["Jeans", "Trousers", "Shorts"],
};

export default function MegaMenu({ children }) {
  const [active, setActive] = useState("Women Ethnic");

  return (
    <div className={styles.wrapper}>
      <span className={styles.trigger}>{children}</span>

      <div className={styles.menu}>
        <div className={styles.left}>
          {Object.keys(DATA).map((item) => (
            <div
              key={item}
              className={`${styles.leftItem} ${
                active === item ? styles.active : ""
              }`}
              onMouseEnter={() => setActive(item)}
            >
              {item}
              <span className={styles.arrow}>›</span>
            </div>
          ))}
        </div>

        <div className={styles.right}>
          {DATA[active].map((sub) => (
            <div key={sub} className={styles.rightItem}>
              {sub}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
