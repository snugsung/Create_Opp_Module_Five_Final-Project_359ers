import ProductModal from "./ProductModal";

const fakeProduct = {
  name: "Test Shoe",
  demographic: "Men",
  category: "Footwear",
  type: "Running",
  primaryColor: "Red",
  secondaryColor: "Black",
  description: "Lightweight running shoe for testing",
  price: 129.99
};

const ModalTest = () => {
  return (
    <div>
      <ProductModal product={fakeProduct} onClose={() => console.log("close")} />
    </div>
  );
};

export default ModalTest;
