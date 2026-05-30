
import Navbar from'./component/navbar/Navbar';
import Hero from './component/hero/Hero';
import Marquee from './component/marquee/Marquee'
import About from './component/about/About';
import Menu from './component/menu/Menu';
import Experience from './component/experience/Experience';
import Gallery from './component/gallery/Gallery';
import Visit from './component/Visit/Visit';
import Footer from './component/Footer/Footer'
const App = () => {
    const menuItems = [
  {
    id: 1,
    name: "Nebula Espresso",
    description:
      "Double ristretto with notes of dark chocolate, tobacco and a lingering sweetness.",
    price: 320,
    category: "Espresso",
    tag: "Signature",
    rating: 5,
  },
  {
    id: 2,
    name: "Velvet Americano",
    description:
      "Long black with Ethiopian Yirgacheffe — bright, floral, with a citrus finish.",
    price: 280,
    category: "Americano",
    tag: "",
    rating: 5,
  },
  {
    id: 3,
    name: "Silhouette Macchiato",
    description:
      "Espresso kissed with a cloud of microfoam. Minimal. Perfect.",
    price: 340,
    category: "Macchiato",
    tag: "",
    rating: 5,
  },
  {
    id: 4,
    name: "Amber Cortado",
    description:
      "Equal parts espresso and steamed whole milk. Honest and elegant.",
    price: 360,
    category: "Cortado",
    tag: "Bestseller",
    rating: 5,
  },
  {
    id: 5,
    name: "Midnight Latte",
    description:
      "Charcoal-infused milk with double shot and a whisper of vanilla.",
    price: 440,
    category: "Latte",
    tag: "New",
    rating: 5,
  },
  {
    id: 6,
    name: "Rose Cardamom Latte",
    description:
      "Cold-pressed rose with green cardamom — our most poetic creation.",
    price: 480,
    category: "Latte",
    tag: "",
    rating: 5,
  },
  {
    id: 7,
    name: "Hazelnut Fog",
    description:
      "Steamed oat milk, roasted hazelnut syrup, and velvety espresso.",
    price: 420,
    category: "Special",
    tag: "",
    rating: 5,
  },
  {
    id: 8,
    name: "Saffron Gold Latte",
    description:
      "A nod to Indian luxury. Saffron, almond milk, and single-origin espresso.",
    price: 520,
    category: "Latte",
    tag: "Chef's Pick",
    rating: 5,
  },
  {
    id: 9,
    name: "Obsidian Cold Brew",
    description:
      "18-hour slow-steeped Colombian on ice. Clean, bold, zero bitterness.",
    price: 380,
    category: "Cold Brew",
    tag: "",
    rating: 5,
  },
  {
    id: 10,
    name: "Nitro Reserve",
    description:
      "Nitrogen-infused cold brew on tap — cascading, creamy, extraordinary.",
    price: 420,
    category: "Cold Brew",
    tag: "On Tap",
    rating: 5,
  },
  {
    id: 11,
    name: "Cold Brew Tonic",
    description:
      "Cold brew over Fever-Tree tonic with orange zest. Unexpected and brilliant.",
    price: 440,
    category: "Cold Brew",
    tag: "",
    rating: 5,
  },
  {
    id: 12,
    name: "Dark Chocolate Tart",
    description:
      "Ganache on a buttery crust, dusted with single-origin cocoa powder.",
    price: 360,
    category: "Dessert",
    tag: "",
    rating: 5,
  },
  {
    id: 13,
    name: "Espresso Panna Cotta",
    description:
      "Silky cream dessert infused with double espresso, served chilled.",
    price: 320,
    category: "Dessert",
    tag: "Pairing",
    rating: 5,
  },
  {
    id: 14,
    name: "Affogato Noir",
    description:
      "Vanilla gelato drowned in a hot double espresso shot. A classic, perfected.",
    price: 340,
    category: "Dessert",
    tag: "",
    rating: 5,
  },
];

  return (
    <div>
      <Navbar />
      <section id="home">
        <Hero />
      </section>

      <Marquee />

      <section id="about">
        <About />
      </section>

      <section id="menu">
        <Menu menuItems={menuItems} />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="gallery">
        <Gallery />
      </section>

      <section id="visit">
        <Visit />
      </section>

      <section id="footer">
        <Footer />
      </section>
    </div>
  )

}
export default App
