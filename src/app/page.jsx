import styles from "./page.module.scss";
import Nav from "./components/Nav/Nav";
import HeroSlider from "./components/HeroSlider/Hero";
import Description from "./components/Description/Description";
import ChipScroll from "./components/ChipScroll/ChipScroll";
import Content from "./components/Content/Content";
import Footer from "./components/Footer/Footer";
import Marquee from "./components/Marquee/Marquee";

export default function Home() {
  return (
    <main className={styles.main}>
      <Nav />
      <HeroSlider />
      <Marquee />
      <Description />
      <ChipScroll />
      <Content />
      <Footer />
    </main>
  );
}
