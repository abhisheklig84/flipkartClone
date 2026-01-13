/* eslint-disable jsx-a11y/anchor-is-valid */
import styles from "./flipkartContent.module.scss";

const FlipkartContent = () => {
  return (
    <section className={styles.wrapper}>
      <h1 className={styles.mainTitle}>
        Flipkart: India's Ultimate One-Stop Online Shopping Destination
      </h1>

      <p>
        Welcome to Flipkart, India's trusted and beloved e-commerce platform,
        revolutionising online shopping since 2007. With over 200 million users,
        150 million+ products across 80+ categories, Flipkart isn’t just an
        online store; it’s your digital shopping companion.
      </p>

      <Section
        title="What Can You Buy from Flipkart?"
        content={[
          "Flipkart’s strength lies in its incredible diversity. From mobiles and electronics to daily groceries and furniture, Flipkart covers every need, aspiration, and budget.",
        ]}
      />

      <Section
        title="Mobiles and Electronics"
        content={[
          "Explore smartphones, 5G phones, gaming phones, refurbished mobiles, and accessories like earbuds, smartwatches, fitness bands, chargers, power banks, and VR headsets.",
          "Shop laptops including ultrabooks, gaming laptops, Chromebooks, tablets, bluetooth speakers, headphones, digital cameras, printers, and monitors.",
        ]}
        links={[
          "smartphones",
          "earbuds",
          "smartwatches",
          "gaming laptops",
          "digital cameras",
        ]}
      />

      <Section
        title="Home and Kitchen Appliances"
        content={[
          "Upgrade your home with Smart TVs, home theatre systems, refrigerators, washing machines, air conditioners, water purifiers, microwaves, geysers, and air purifiers.",
          "Equip your kitchen with mixer-grinders, electric kettles, coffee makers, induction cooktops, rice cookers, and vacuum cleaners.",
        ]}
      />

      <Section
        title="Fashion and Beauty"
        content={[
          "Shop fashion for men, women, and kids including ethnic wear, western wear, footwear, handbags, watches, sunglasses, and jewellery.",
          "Choose from skincare, makeup, haircare, fragrances, grooming tools, and personal care essentials.",
        ]}
        links={["Handbags", "watches", "sunglasses", "makeup", "haircare"]}
      />

      <Section
        title="Home and Furniture"
        content={[
          "Furnish your home with lighting, curtains, clocks, wall paintings, photo frames, cupboards, sofas, beds, wardrobes, dining tables, and modular kitchens.",
          "Discover safe designs, premium mattresses, storage solutions, and decor items.",
        ]}
      />

      <Section
        title="Daily Essentials"
        content={[
          "Shop household supplies, cleaning products, diapers, baby care, toys, stationery, school supplies, groceries, and health products.",
        ]}
      />

      <Section
        title="Sports, Fitness & Two Wheelers"
        content={[
          "Explore scooters, motorcycles, electric vehicles, bicycles, fitness equipment, gym accessories, sports gear, musical instruments, and gaming consoles.",
        ]}
      />

      <Section
        title="Gift Cards & Rewards"
        content={[
          "Buy Flipkart Gift Cards for birthdays, weddings, festivals, and corporate gifting. Earn SuperCoins and redeem them for discounts, subscriptions, and exclusive rewards.",
        ]}
      />

      <Section
        title="Payment and Affordability"
        content={[
          "Enjoy No Cost EMI, Debit Card EMI, UPI payments, Pay Later options, and flexible financing with major banks.",
        ]}
      />

      <Section
        title="Flipkart Services"
        content={[
          "Flipkart Flights helps you book domestic flights effortlessly.",
          "Flipkart Minutes delivers groceries and gadgets in minutes.",
          "Flipkart Reset & Exchange lets you trade-in old devices.",
          "Flipkart Kilos brings grocery shopping online.",
        ]}
        links={[
          "Flipkart Flights",
          "Flipkart Minutes",
          "Flipkart Exchange Store",
        ]}
      />

      <Section
        title="Why Choose Flipkart?"
        list={[
          "India’s largest product selection",
          "Best prices with frequent offers",
          "Fast & reliable delivery",
          "100% genuine products",
          "24x7 customer support",
          "Innovative services & technology",
        ]}
      />

      <Section
        title="Get Exclusive Offers and Deals in Popular Sale Events"
        content={[
          "Shop during Big Billion Days, End of Season Sale (EOSS), GOAT Sale, and many monthly sale events to get the best discounts and offers.",
        ]}
      />
    </section>
  );
};

const Section = ({ title, content = [], list = [], links = [] }) => (
  <div className={styles.section}>
    <h2>{title}</h2>

    {content.map((text, index) => (
      <p key={index}>
        {text}{" "}
        {links.length > 0 &&
          links.map((link, i) => (
            <a key={i} href="#" className={styles.link}>
              {link}
            </a>
          ))}
      </p>
    ))}

    {list.length > 0 && (
      <ol>
        {list.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ol>
    )}
  </div>
);

export default FlipkartContent;
