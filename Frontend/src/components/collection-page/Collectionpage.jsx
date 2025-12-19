import { useParams } from "react-router-dom";
import ProductCard from "../../components/product-card/ProductCard";
import styles from "./CollectionPage.module.css";

// Hardcoded product-like objects that match ProductCard 
const GIFTS_ITEMS = [
  {
    id: 101,
    name: "New Balance Trainers",
    description: "Lightweight trainers for everyday workouts.",
    price: 89.99,
    image: "/images/running1.webp", 
    category: "Shoes",
    type: "Trainers",
    department: "Men",
    primaryColorCode: "Black",
  secondaryColorCode: "Grey",
  },
  {
    id: 102,
    name: "Hockey Stick",
    description: "Soft fleece hoodie for cool weather.",
    price: 69.99,
    image: "/images/hockey1.jpg",
    category: "Apparel",
    type: "Hoodie",
    department: "Men",
    primaryColorCode: "red",
  secondaryColorCode: "light purple",
  },
  {
    id: 103,
    name: " Oftec Ice Skates ",
    description: "Breathable shorts for running or training.",
    price: 39.99,
    image: "/images/mens-ice-skates-featured.webp",
    category: "Apparel",
    type: "Shorts",
    department: "Men",
    primaryColorCode: "blue",
  secondaryColorCode: "orange",
  },
  {
    id: 104,
    name: "Brava Soccer Ball",
    description: "Classic sports cap with adjustable strap.",
    price: 24.99,
    image: "/images/soccer2.webp",
    category: "Accessories",
    type: "Cap",
    department: "Men",
    primaryColorCode: "white",
  secondaryColorCode: "black",
  },
  {
    id: 105,
    name: "Mamba Boxing Gloves",
    description: "Cushioned crew socks in a 3-pack.",
    price: 14.99,
    image: "/images/kids-boxing-gloves-featured.webp",
    category: "Accessories",
    type: "Socks",
    department: "Men",
    primaryColorCode: "yellow",
  secondaryColorCode: "green",
  },
];

const WINTER_ITEMS = [
  {
    id: 201,
    name: "Winter Ready Football",
    description: "Responsive running shoe for daily mileage.",
    price: 119.99,
    image: "/images/football1.png",
    category: "Shoes",
    type: "Running Shoe",
    department: "Women",
    primaryColorCode: "light green",
  secondaryColorCode: "Purple",
  },
  {
    id: 202,
    name: "Winter Reday Golf Balls",
    description: "High-waisted leggings with stretch fit.",
    price: 59.99,
    image: "/images/golf1.png",
    category: "Apparel",
    type: "Leggings",
    department: "Women",
    primaryColorCode: "Brown",
  secondaryColorCode: "Pink",
  },
  {
    id: 203,
    name: "Winter Ready Lifting Gloves",
    description: "Medium-support sports bra.",
    price: 39.99,
    image: "/images/weightlifting-mens3.jpg",
    category: "Apparel",
    type: "Sports Bra",
    department: "Women",
    primaryColorCode: "Violet",
  secondaryColorCode: "Light yellow",
  },
  {
    id: 204,
    name: "Winter Ready Basketball",
    description: "Lightweight windbreaker for outdoor training.",
    price: 99.99,
    image: "/images/basketball1.png",
    category: "Apparel",
    type: "Jacket",
    department: "Women",
    primaryColorCode: "Indigo",
  secondaryColorCode: "Grey",
  },
  {
    id: 205,
    name: "Winter Ready Skateboard",
    description: "Spacious training duffel with multiple pockets.",
    price: 79.99,
    image: "/images/skateboard1.png",
    category: "Accessories",
    type: "Duffel Bag",
    department: "Women",
    primaryColorCode: "Red",
  secondaryColorCode: "Orange",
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