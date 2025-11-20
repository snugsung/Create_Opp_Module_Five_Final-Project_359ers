import ProductCard from "./ProductCard";

const NewProducts = ({ products }) => {
  if (!products || products.length === 0) return null;

  return (
    <div>
      <h2>New Products</h2>
      <div className="container">
        <div className="row justify-content-center d-flex align-items-stretch">
          {products.slice(0, 5).map((product) => (
            <div
              key={`${product.id}-${product.category}`}
              className="col-lg-2 col-md-3 col-sm-6 mb-4"
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewProducts;
