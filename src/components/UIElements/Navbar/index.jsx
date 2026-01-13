import { useEffect, useState } from "react";
import SearchIcon from "../../../assets/icons/SearchIcon";
import { navbarList, signInConstants } from "../../../constants/navbar";
import styles from "./navbar.module.scss";
import ProfieIcon from "../../../assets/icons/ProfieIcon";
import TooltipIcon from "../../../assets/icons/TooltipIcon";
import CartIcon from "../../../assets/icons/CartIcon";
import SellerIcon from "../../../assets/icons/SellerIcon";
import HambourgourDot from "../../../assets/icons/HambourgourDot";
import Tooltip from "../Tooltip";

const Navbar = () => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [mouseHoveredOnLoginBtn, setMouseHoveredOnLoginBtn] = useState(false);

  useEffect(() => {
    const handleBodyClick = () => {
      setShowDropDown(false);
      console.log("first");
    };

    document.body.addEventListener("click", handleBodyClick);
    return () => {
      document.body.removeEventListener("click", handleBodyClick);
    };
  }, []);

  return (
    <div className={styles.navbarContainer}>
      <header>
        <div className={styles.leftSection}>
          <picture title="Flipkart" className={styles.logo}>
            <source
              srcSet="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-11f9e2.svg"
              media="(min-width: 767px)"
            />
            <source
              srcSet="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus_mobile-f4d035.svg"
              media="(max-width: 766px)"
            />
            <img
              src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkheaderlogo_exploreplus-11f9e2.svg"
              width="160"
              height="40"
              title="Flipkart"
              alt="Flipkart logo"
            />
          </picture>

          <div
            className={styles.inputContainer}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.iconContainer}>
              <SearchIcon />
            </div>

            <div
              className={styles.searchContainer}
              onClick={() => setShowDropDown(true)}
            >
              <input placeholder="Search for Products, Brands and More" />
            </div>

            {showDropDown ? (
              <div className={styles.dropDownContainer}>
                <p className={styles.title}>Trending</p>
                {navbarList?.map((item, index) => {
                  return (
                    <div
                      key={index}
                      className={styles.individualList}
                      onClick={() => setShowDropDown(false)}
                    >
                      <div>
                        <img
                          class="iSAepO HImJXk"
                          alt=""
                          src="https://rukminim1.flixcart.com/www/100/100/promos/20/07/2022/ea2077a7-575d-4fb9-a4dd-6df16e53c5d8.png?q=90"
                        />
                      </div>
                      <p>{item}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              ""
            )}
          </div>
        </div>

        <div className={styles.rightSection}>
          <Tooltip
            content={
              <div className={styles.loginDropDownContainer}>
                <div className={styles.topSection}>
                  <p>New customer?</p>
                  <p>Sign Up</p>
                </div>

                <div className={styles.bottomSection}>
                  {signInConstants?.map((item, index) => {
                    return (
                      <div key={index} className={styles.list}>
                        {item}
                      </div>
                    );
                  })}
                </div>
              </div>
            }
            offset={{ bottom: -260, left: 13 }}
          >
            {" "}
            <div
              className={styles.loginButton}
              onMouseEnter={() => setMouseHoveredOnLoginBtn(true)}
              onMouseLeave={() => setMouseHoveredOnLoginBtn(false)}
            >
              <ProfieIcon fill={mouseHoveredOnLoginBtn ? "#fff" : "#000"} />
              Login
              <TooltipIcon fill={mouseHoveredOnLoginBtn ? "#fff" : "#000"} />
            </div>
          </Tooltip>

          <div className={styles.cartButton}>
            <CartIcon />
            Cart
          </div>

          <div className={styles.sellerButton}>
            <SellerIcon />
            Become a Seller
          </div>

          <div className={styles.dotIcon}>
            <HambourgourDot />
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
