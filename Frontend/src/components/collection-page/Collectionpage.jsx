import { useParams } from "react-router-dom";
import ProductCard from "../../components/product-card/ProductCard";
import styles from "./CollectionPage.module.css";

// Hardcoded product-like objects that match ProductCard 
const GIFTS_ITEMS = [
  {
    id: 101,
    name: "Left Collection Trainer",
    description: "Lightweight trainers for everyday workouts.",
    price: 89.99,
    image: "/images/running1.webp", // update to real image later
    category: "Shoes",
    type: "Trainers",
    department: "Men",
  },
  {
    id: 102,
    name: "Left Collection Hoodie",
    description: "Soft fleece hoodie for cool weather.",
    price: 69.99,
    image: "/images/hockey1.jpg",
    category: "Apparel",
    type: "Hoodie",
    department: "Men",
  },
  {
    id: 103,
    name: "Left Collection Shorts",
    description: "Breathable shorts for running or training.",
    price: 39.99,
    image: "/images/mens-ice-skates-featured.webp",
    category: "Apparel",
    type: "Shorts",
    department: "Men",
  },
  {
    id: 104,
    name: "Left Collection Cap",
    description: "Classic sports cap with adjustable strap.",
    price: 24.99,
    image: "/images/soccer2.webp",
    category: "Accessories",
    type: "Cap",
    department: "Men",
  },
  {
    id: 105,
    name: "Left Collection Socks",
    description: "Cushioned crew socks in a 3-pack.",
    price: 14.99,
    image: "/images/kids-boxing-gloves-featured.webp",
    category: "Accessories",
    type: "Socks",
    department: "Men",
  },
];

const WINTER_ITEMS = [
  {
    id: 201,
    name: "Right Collection Running Shoe",
    description: "Responsive running shoe for daily mileage.",
    price: 119.99,
    image: "/images/football1.png",
    category: "Shoes",
    type: "Running Shoe",
    department: "Women",
  },
  {
    id: 202,
    name: "Right Collection Leggings",
    description: "High-waisted leggings with stretch fit.",
    price: 59.99,
    image: "/images/golf1.png",
    category: "Apparel",
    type: "Leggings",
    department: "Women",
  },
  {
    id: 203,
    name: "Right Collection Sports Bra",
    description: "Medium-support sports bra.",
    price: 39.99,
    image: "/images/weightlifting-mens3.jpg",
    category: "Apparel",
    type: "Sports Bra",
    department: "Women",
  },
  {
    id: 204,
    name: "Right Collection Jacket",
    description: "Lightweight windbreaker for outdoor training.",
    price: 99.99,
    image: "/images/basketball1.png",
    category: "Apparel",
    type: "Jacket",
    department: "Women",
  },
  {
    id: 205,
    name: "Right Collection Duffel",
    description: "Spacious training duffel with multiple pockets.",
    price: 79.99,
    image: "/images/skateboard1.png",
    category: "Accessories",
    type: "Duffel Bag",
    department: "Women",
  },
];

const CollectionPage = () => {
  const { side } = useParams(); // "gifts" or "winter"

  const collectionMap = {
    gifts: { title: "Happy Holidays!", items: GIFTS_ITEMS },
    winter: { title: "Winter Sports", items: WINTER_ITEMS },
  };

  const current = collectionMap[side] || { title: "Collection", items: [] };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{current.title}</h1>

      <div className={styles.grid}>
        {current.items.map((product) => (
          <div key={product.id} className={styles.cardWrapper}>
            <ProductCard product={product} showPrice={true} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollectionPage;