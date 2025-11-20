import { useState } from "react";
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
  const [showModal, setShowModal] = useState(true);

  return (
    <div>
      {showModal && (
        <ProductModal
          product={fakeProduct}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
};

export default ModalTest;
