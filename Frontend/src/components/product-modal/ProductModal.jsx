/**
 * ProductModal Component
 *
 * @description
 * Displays a Bootstrap modal containing full product details.
 * Modal closes when:
 *   - User clicks the close (X) button
 *   - User clicks outside the modal window
 *
 * @param {Object} product - The selected product to display
 * @param {Function} onClose - Function that closes the modal
 *
 * @returns JSX modal component
 */

const ProductModal = ({ product, onClose }) => {
  return (
    // Overlay background + close on outside click
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
      onClick={onClose}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          {/* Modal header with Bootstrap close button */}
          <div className="modal-header">
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          {/* Modal body - stops click from closing modal */}
          <div className="modal-body" onClick={(e) => e.stopPropagation()}>
            
            {/* Product details */}
            <p>
              <strong>Name:</strong> {product?.name}
            </p>

            <img
              src={product?.image}
              alt={product?.name}
              className="img-fluid mb-3"
            />

            <p>
              <strong>Description:</strong> {product?.description}
            </p>

            <p>
              <strong>Demographic:</strong> {product?.demographic}
            </p>

            <p>
              <strong>Category:</strong> {product?.category}
            </p>

            <p>
              <strong>Type:</strong> {product?.type}
            </p>

            <p>
              <strong>Primary Color:</strong> {product?.primaryColor}
            </p>

            <p>
              <strong>Secondary Color:</strong> {product?.secondaryColor}
            </p>

            <p>
              <strong>Price:</strong> ${product?.price}
            </p>

          </div>
        </div>
      </div>
    </div>
  );
};
export default ProductModal;
