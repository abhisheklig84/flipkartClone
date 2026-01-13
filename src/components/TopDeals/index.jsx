import { topDealsList } from "../../constants/slider";
import Slider from "../Slider";
import styles from "./topDeals.module.scss";

const TopDeals = ({ className, screen }) => {
  return (
    <div
      className={`${styles.leftSection} ${className} ${
        screen ? styles.wrapper : ""
      }`}
    >
      <div className={styles.titleSection}>Top Deals</div>
      <Slider>
        {topDealsList?.map((item, index) => {
          return (
            <div key={index} className={styles.productContainer}>
              <div className={styles.imageContainer}>
                <img src={item?.link} alt={item?.title} />
              </div>
              <div className={styles.productDetails}>
                <p>{item.title} </p>{" "}
                <p className={styles.price}>{item?.price}</p>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

export default TopDeals;
