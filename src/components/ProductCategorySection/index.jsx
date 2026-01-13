import TooltipIcon from "../../assets/icons/TooltipIcon";
import { productCategoryList } from "../../constants/productCategory";
import styles from "./productCategorySection.module.scss";

import MegaMenu from "../MegaMenu";

const ProductCategorySection = () => {
  return (
    <div className={styles.productCategoryWrapper}>
      <div className={styles.listContainer}>
        {productCategoryList?.map((item, index) => {
          if (item?.showDropDown) {
            return (
              <MegaMenu>
                <div key={index} className={styles.individualCategory}>
                  <img src={item?.link} alt={item?.text} />
                  <div className={styles.bottomSection}>
                    <p>{item?.text}</p>

                    {item?.showDropDown ? <TooltipIcon fill={"#000"} /> : ""}
                  </div>
                </div>
              </MegaMenu>
            );
          } else {
            return (
              <div key={index} className={styles.individualCategory}>
                <img src={item?.link} alt={item?.text} />
                <div className={styles.bottomSection}>
                  <p>{item?.text}</p>

                  {item?.showDropDown ? <TooltipIcon fill={"#000"} /> : ""}
                </div>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};

export default ProductCategorySection;
