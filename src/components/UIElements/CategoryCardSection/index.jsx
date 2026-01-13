import RightArrowCircle from "../../../assets/icons/RightArrowCircle";
import styles from "./categoryCardSection.module.scss";

const CategoryCardSection = ({ title, items, onArrowClick }) => {
  return (
    <section className={styles.categorySection}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{title}</h2>

        <div className={styles.svgContainer}>
          <RightArrowCircle />
        </div>
      </div>

      <div className={styles.cardList}>
        {items.map((item, index) => (
          <div className={styles.categoryCard} key={index}>
            <div className={styles.cardImageWrapper}>
              <img
                src={item.image}
                alt={item.title}
                className={styles.cardImage}
              />
            </div>

            <div className={styles.cardContent}>
              <p className={styles.cardTitle}>{item.title}</p>
              <p className={styles.cardOffer}>{item.offer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryCardSection;
