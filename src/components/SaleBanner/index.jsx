import TopDeals from "../TopDeals";
import styles from "./saleBanner.module.scss";

const SaleBanner = () => {
  return (
    <div className={styles.saleBanner}>
      <picture>
        <source
          srcSet="
            https://rukminim1.flixcart.com/fk-p-flap/1600/230/image/1f13bb1a7a222368.jpg?q=80 1x,
            https://rukminim1.flixcart.com/fk-p-flap/3200/460/image/1f13bb1a7a222368.jpg?q=60 2x
          "
          media="(min-width: 1192px)"
        />

        <source
          srcSet="
            https://rukminim1.flixcart.com/fk-p-flap/1000/140/image/1f13bb1a7a222368.jpg?q=80 1x,
            https://rukminim1.flixcart.com/fk-p-flap/2000/280/image/1f13bb1a7a222368.jpg?q=60 2x
          "
          media="(min-width: 768px) and (max-width: 1191px)"
        />

        <img
          src="https://rukminim1.flixcart.com/fk-p-flap/1600/230/image/1f13bb1a7a222368.jpg?q=90"
          alt="Sale Banner"
          loading="eager"
          fetchPriority="auto"
          className={styles.bannerImage}
          srcSet="
            https://rukminim1.flixcart.com/fk-p-flap/480/70/image/1f13bb1a7a222368.jpg?q=80 1x,
            https://rukminim1.flixcart.com/fk-p-flap/960/140/image/1f13bb1a7a222368.jpg?q=60 2x
          "
        />
      </picture>

      <div className={styles.bottomSection}>
        <TopDeals className={styles.leftSection} />
        <div className={styles.rightSection}>
          <img
            src="https://rukminim1.flixcart.com/fk-p-flap/1060/1620/image/ce3cf81edb760559.jpg?q=60"
            alt="asds"
          />
        </div>
      </div>
    </div>
  );
};

export default SaleBanner;
