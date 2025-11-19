import ProductCard from "./ProductCard";

const NewProducts = ({ products }) => {
  const newestProducts = [...products]
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
    .slice(0, 5); //Limit to 5 newest products

  return (
    <div>
      <h2>New Products</h2>
      <div className="container">
        <div className="row justify-content-center d-flex align-items-stretch">
          {newestProducts.map((product) => (
            <div key={product.id} className="col-lg-2 col-md-3 col-sm-6 mb-4">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewProducts;
