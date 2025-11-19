const ProductModal = ({ product, onClose }) => {
  return (
    <div className="modal fade show" onClick={onClose}>
      <div className="modal-dialog modal-dialog-centered">

        <div className="modal-content">
          <div className="modal-header">
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            ></button>
          </div>

          <div className="modal-body">
             <p><strong>Name:</strong> {product?.name}</p>
             </div>
        </div>
      </div>
    </div>
  );
};
export default ProductModal;
