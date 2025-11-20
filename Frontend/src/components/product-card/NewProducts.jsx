import ProductCard from "./ProductCard";

const NewProducts = ({ products }) => {
  if (!products || products.length === 0) return null;

  const sortedProducts = [...products].sort(
    (a, b) => new Date(b.releaseDate) - new Date(a.releaseDate)
  );

  const topProducts = [];
  const categoriesAdded = new Set();

  for (let product of sortedProducts) {
    if (!categoriesAdded.has(product.category)) {
      topProducts.push(product);
      categoriesAdded.add(product.category);
    }
    if (topProducts.length === 5) break;
  }
  if (topProducts.length < 5) {
    for (let product of sortedProducts) {
      if (!topProducts.includes(product)) {
        topProducts.push(product);
      }
      if (topProducts.length === 5) break;
    }
    console.log(products.map((p) => `${p.name} - ${p.category}`));
  }

  return (
    <div>
      <h2>New Products</h2>
      <div className="container">
        <div className="row justify-content-center d-flex align-items-stretch">
          {topProducts.map((product) => (
            <div
              key={`${product.id}-${product.category}`}
              className="col-lg-2 col-md-3 col-sm-6 mb-4 d-flex"
            >
              <div className="new-products-card flex-grow-1">
                <ProductCard product={product} showPrice={false} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewProducts;
