import styles from "./footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <section className={styles.top}>
        <div className={styles.column}>
          <h4>ABOUT</h4>
          <p>Contact Us</p>
          <p>About Us</p>
          <p>Careers</p>
          <p>Flipkart Stories</p>
          <p>Press</p>
          <p>Corporate Information</p>
        </div>

        <div className={styles.column}>
          <h4>GROUP COMPANIES</h4>
          <p>Myntra</p>
          <p>Cleartrip</p>
          <p>Shopsy</p>
        </div>

        <div className={styles.column}>
          <h4>HELP</h4>
          <p>Payments</p>
          <p>Shipping</p>
          <p>Cancellation & Returns</p>
          <p>FAQ</p>
        </div>

        <div className={styles.column}>
          <h4>CONSUMER POLICY</h4>
          <p>Cancellation & Returns</p>
          <p>Terms Of Use</p>
          <p>Security</p>
          <p>Privacy</p>
          <p>Sitemap</p>
          <p>Grievance Redressal</p>
          <p>EPR Compliance</p>
        </div>

        <div className={styles.address}>
          <div className={styles.line} />
          <div>
            <h4>Mail Us:</h4>
            <p>Flipkart Internet Private Limited</p>
            <p>Buildings Alyssa, Begonia & Clove</p>
            <p>Embassy Tech Village</p>
            <p>Outer Ring Road</p>
            <p>Bengaluru, 560103</p>
            <p>Karnataka, India</p>

            <h4>Social</h4>
            <div className={styles.social}>
              <p>Facebook</p>
              <p>Twitter</p>
              <p>YouTube</p>
              <p>Instagram</p>
            </div>
          </div>
        </div>

        <div className={styles.anotherAddress}>
          <h4>Registered Office Address:</h4>
          <p>Flipkart Internet Private Limited</p>
          <p>Buildings Alyssa, Begonia & Clove</p>
          <p>Embassy Tech Village</p>
          <p>Outer Ring Road</p>
          <p>Bengaluru, 560103</p>
          <p>Karnataka, India</p>
          <p>CIN: U51109KA2012PTC066107</p>
          <p>
            Telephone: <span>044-45614700</span> / <span>044-67415800</span>
          </p>
        </div>
      </section>

      <section className={styles.bottom}>
        <p>Become a Seller</p>
        <p>Advertise</p>
        <p>Gift Cards</p>
        <p>Help Center</p>

        <span className={styles.copy}>© 2007-2026 Flipkart.com</span>

        <img
          src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-69e7ec.svg"
          alt="asd"
        />
      </section>
    </footer>
  );
};

export default Footer;
