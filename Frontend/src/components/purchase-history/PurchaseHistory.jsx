import { useState, useEffect } from "react";
import { getPurchasesByEmail } from "../../services/PurchaseHistoryService";
import { getCurrentUserEmail } from "../../services/UserService";
import styles from "./PurchaseHistory.module.css";

function PurchaseHistory() {
  const [purchases, setPurchases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const email = getCurrentUserEmail();
        if (!email) {
          setError("Please log in to view your purchase history");
          setIsLoading(false);
          return;
        }
        const data = await getPurchasesByEmail(email);
        setPurchases(data || []);
      } catch (err) {
        console.error("Error fetching purchases:", err);
        setError("Failed to load purchase history. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  const calculatePurchaseTotal = (purchase) => {
    if (!purchase.products || purchase.products.length === 0) {
      return 0;
    }
    return purchase.products.reduce((total, lineItem) => {
      const price = lineItem.product?.price || 0;
      const quantity = lineItem.quantity || 0;
      return total + (price * quantity);
    }, 0);
  };

  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading your purchase history...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (purchases.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.empty}>
          <h2>No Purchase History</h2>
          <p>You haven't made any purchases yet.</p>
          <p>Start shopping to see your order history here!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Purchase History</h1>
        <p className={styles.subtitle}>
          View all your past orders and purchase details
        </p>
      </div>

      <div className={styles.purchasesList}>
        {purchases.map((purchase) => {
          const total = calculatePurchaseTotal(purchase);

          return (
            <div key={purchase.id} className={styles.purchaseCard}>
              <div className={styles.purchaseHeader}>
                <div className={styles.purchaseInfo}>
                  <h3>Order #{purchase.id}</h3>
                  <span className={styles.itemCount}>
                    {purchase.products?.length || 0} item(s)
                  </span>
                </div>
                <div className={styles.purchaseTotal}>
                  ${total.toFixed(2)}
                </div>
              </div>

              <div className={styles.productsSection}>
                <h4>Products</h4>
                <div className={styles.productsList}>
                  {purchase.products?.map((lineItem) => (
                    <div key={lineItem.id} className={styles.productItem}>
                      {lineItem.product?.imageSrc && (
                        <img
                          src={lineItem.product.imageSrc}
                          alt={lineItem.product.name}
                          className={styles.productImage}
                        />
                      )}
                      <div className={styles.productDetails}>
                        <p className={styles.productName}>
                          {lineItem.product?.name || "Unknown Product"}
                        </p>
                        <p className={styles.productMeta}>
                          Quantity: {lineItem.quantity} × ${lineItem.product?.price?.toFixed(2) || "0.00"}
                        </p>
                      </div>
                      <div className={styles.productTotal}>
                        ${((lineItem.product?.price || 0) * lineItem.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.addressSection}>
                <div className={styles.addressColumn}>
                  <h4>Delivery Address</h4>
                  <div className={styles.address}>
                    <p>{purchase.deliveryAddress?.firstName} {purchase.deliveryAddress?.lastName}</p>
                    <p>{purchase.deliveryAddress?.deliveryStreet}</p>
                    {purchase.deliveryAddress?.deliveryStreet2 && (
                      <p>{purchase.deliveryAddress.deliveryStreet2}</p>
                    )}
                    <p>
                      {purchase.deliveryAddress?.deliveryCity}, {purchase.deliveryAddress?.deliveryState} {purchase.deliveryAddress?.deliveryZip}
                    </p>
                  </div>
                </div>

                <div className={styles.addressColumn}>
                  <h4>Billing Information</h4>
                  <div className={styles.address}>
                    <p>{purchase.billingAddress?.billingStreet}</p>
                    {purchase.billingAddress?.billingStreet2 && (
                      <p>{purchase.billingAddress.billingStreet2}</p>
                    )}
                    <p>
                      {purchase.billingAddress?.billingCity}, {purchase.billingAddress?.billingState} {purchase.billingAddress?.billingZip}
                    </p>
                    <p className={styles.contactInfo}>{purchase.billingAddress?.email}</p>
                    <p className={styles.contactInfo}>{purchase.billingAddress?.phone}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PurchaseHistory;
