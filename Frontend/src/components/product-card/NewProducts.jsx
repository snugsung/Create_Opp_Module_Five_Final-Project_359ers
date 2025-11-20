import ProductCard from "./ProductCard";

const NewProducts = ({ products }) => {
  if (!products || products.length === 0) return null;

  const sortedProducts = [...products].sort(
    (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
  );

  const topProducts = sortedProducts.slice(0, 5);
  const categoriesAdded = [];

  for (let product of sortedProducts) {
    if (!categoriesAdded.includes(product.category)) {
      topProducts.push(product);
      categoriesAdded.push(product.category);
    }
    console.log("Products passed in:", products);
    console.log("Sorted products:", sortedProducts);
    console.log(products.map((p) => p.category));

    if (topProducts.length === 5) break;
  }

  return (
    <div>
      <h2>New Products</h2>
      <div className="container">
        <div className="row justify-content-center d-flex align-items-stretch">
          {topProducts.map((product) => (
            <div
              key={`$product.id}-${product.category}`}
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
