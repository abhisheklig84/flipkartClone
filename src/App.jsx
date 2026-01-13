import styles from "./App.module.scss";
import Carousel from "./components/UIElements/Carousel";
import FlipkartContent from "./components/FlipkartContent";
import ProductCategorySection from "./components/ProductCategorySection";
import SaleBanner from "./components/SaleBanner";
import TopDeals from "./components/TopDeals";
import TopStories from "./components/TopStories";
import CategoryCardSection from "./components/UIElements/CategoryCardSection";
import Footer from "./components/UIElements/Footer";
import Layout from "./components/UIElements/Layout";

const App = () => {
  return (
    <Layout>
      <ProductCategorySection />
      <Carousel />

      <SaleBanner />

      <div className={styles.categorySection}>
        {Array(3)
          ?.fill("")
          ?.map((_, index) => {
            return (
              <div key={index}>
                <CategoryCardSection
                  title="Home Decor & Furnishing"
                  items={[
                    {
                      title: "Water Bottles & Flasks",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bottle/l/p/h/500-vacuum-flask-bottle-set-1-vacuum-flask-bottle-set-easytobuy-original-imahgxffpupz2phv.jpeg?q=60",
                    },
                    {
                      title: "Wall Clocks",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/wall-clock/d/x/j/wooden-wall-clock-32-5-wc331-analog-kpenterprises-20-original-imahfyyvpngfyxzt.jpeg?q=60",
                    },
                    {
                      title: "Blankets",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/blanket/7/k/v/self-design-emboos-printed-blanket-printed-db-01-t1-gkm-original-imahfxbchqufffrs.jpeg?q=60",
                    },
                    {
                      title: "Bedsheets",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bedsheet/j/v/g/-original-imahept5e25pgd4e.jpeg?q=60",
                    },
                  ]}
                />
              </div>
            );
          })}
      </div>

      <TopDeals screen="full" />
      <div style={{ marginTop: "18px" }} />
      <TopDeals screen="full" />

      <div className={styles.categorySection}>
        {Array(3)
          ?.fill("")
          ?.map((_, index) => {
            return (
              <div key={index}>
                <CategoryCardSection
                  title="Home Decor & Furnishing"
                  items={[
                    {
                      title: "Water Bottles & Flasks",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bottle/l/p/h/500-vacuum-flask-bottle-set-1-vacuum-flask-bottle-set-easytobuy-original-imahgxffpupz2phv.jpeg?q=60",
                    },
                    {
                      title: "Wall Clocks",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/wall-clock/d/x/j/wooden-wall-clock-32-5-wc331-analog-kpenterprises-20-original-imahfyyvpngfyxzt.jpeg?q=60",
                    },
                    {
                      title: "Blankets",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/blanket/7/k/v/self-design-emboos-printed-blanket-printed-db-01-t1-gkm-original-imahfxbchqufffrs.jpeg?q=60",
                    },
                    {
                      title: "Bedsheets",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bedsheet/j/v/g/-original-imahept5e25pgd4e.jpeg?q=60",
                    },
                  ]}
                />
              </div>
            );
          })}
      </div>

      <div className={styles.categorySection}>
        {Array(3)
          ?.fill("")
          ?.map((_, index) => {
            return (
              <div key={index}>
                <CategoryCardSection
                  title="Home Decor & Furnishing"
                  items={[
                    {
                      title: "Water Bottles & Flasks",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bottle/l/p/h/500-vacuum-flask-bottle-set-1-vacuum-flask-bottle-set-easytobuy-original-imahgxffpupz2phv.jpeg?q=60",
                    },
                    {
                      title: "Wall Clocks",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/wall-clock/d/x/j/wooden-wall-clock-32-5-wc331-analog-kpenterprises-20-original-imahfyyvpngfyxzt.jpeg?q=60",
                    },
                    {
                      title: "Blankets",
                      offer: "Special offer",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/blanket/7/k/v/self-design-emboos-printed-blanket-printed-db-01-t1-gkm-original-imahfxbchqufffrs.jpeg?q=60",
                    },
                    {
                      title: "Bedsheets",
                      offer: "Min. 50% Off",
                      image:
                        "https://rukminim1.flixcart.com/image/420/420/xif0q/bedsheet/j/v/g/-original-imahept5e25pgd4e.jpeg?q=60",
                    },
                  ]}
                />
              </div>
            );
          })}
      </div>

      <TopDeals screen="full" />
      <TopStories />
      <FlipkartContent />
      <Footer />
    </Layout>
  );
};

export default App;
