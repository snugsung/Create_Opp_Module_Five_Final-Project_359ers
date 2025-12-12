import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import styles from "./CheckoutPage.module.css";
import ReviewOrderWidget from "./ReviewOrderWidget";
import DeliveryAddress from "./forms/DeliveryAddress";
import BillingDetails from "./forms/BillingDetails";
import makePurchase from "./CheckoutService";
import Toast from "../elements/Toast";
import { getCurrentUser } from "../../services/UserService";

/**
 * @name CheckoutPage
 * @description A view that contains details needed to process a transaction for items
 * @return component
 */
const CheckoutPage = () => {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [billingData, setBillingData] = useState({});
  const [deliveryData, setDeliveryData] = useState({});
  const [checked, setChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  const onBillingChange = (e) => {
    setBillingData({ ...billingData, [e.target.id]: e.target.value });
  };

  const onDeliveryChange = (e) => {
    setDeliveryData({ ...deliveryData, [e.target.id]: e.target.value });
  };

  const handleCheck = () => {
    setChecked(!checked);
  };

  // Redirect if cart is empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  // Check if user is logged in
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (!token) {
      setToastMessage("Please log in to complete checkout.");
      setShowToast(true);
      setTimeout(() => navigate("/"), 2000);
    }
  }, [navigate]);

  // Fetch user data and pre-populate form fields
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userData = await getCurrentUser();

        // Pre-populate delivery address with user's name
        setDeliveryData((prev) => ({
          ...prev,
          firstName: userData.firstName || "",
          lastName: userData.lastName || "",
          street: userData.address || "",
          street2: "",
          city: "",
          state: "",
          zip: "",
        }));

        // Pre-populate billing email
        setBillingData((prev) => ({
          ...prev,
          email: userData.email || "",
          phone: userData.phoneNumber || "",
        }));
      } catch (error) {
        // Silently fail - user can still fill out the form manually
        console.error("Failed to fetch user data:", error);
      }
    };

    fetchUserData();
  }, []);

  const validateForm = () => {
    const errors = {};

    // Delivery Address Validation
    if (!deliveryData.firstName?.trim())
      errors.firstName = "First name is required";
    if (!deliveryData.lastName?.trim())
      errors.lastName = "Last name is required";
    if (!deliveryData.street?.trim())
      errors.street = "Street address is required";
    if (!deliveryData.city?.trim()) errors.city = "City is required";
    if (!deliveryData.state) errors.state = "State is required";
    if (!deliveryData.zip?.trim()) {
      errors.zip = "Zip code is required";
    } else if (!/^\d{5}$/.test(deliveryData.zip.trim())) {
      errors.zip = "Zip code must be 5 digits";
    }

    // Billing Details Validation
    if (!billingData.email?.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billingData.email)) {
      errors.email = "Invalid email format";
    }

    if (!billingData.phone?.trim()) {
      errors.phone = "Phone is required";
    } else if (!/^\d{3}-\d{3}-\d{4}$/.test(billingData.phone.trim())) {
      errors.phone = "Phone must be in format: XXX-XXX-XXXX";
    }

    if (!billingData.creditCard?.trim()) {
      errors.creditCard = "Credit card is required";
    } else if (
      !/^\d{16}$/.test(billingData.creditCard.trim().replace(/\s/g, ""))
    ) {
      errors.creditCard = "Credit card must be 16 digits";
    }

    if (!billingData.cvv?.trim()) {
      errors.cvv = "CVV is required";
    } else if (!/^\d{3,4}$/.test(billingData.cvv.trim())) {
      errors.cvv = "CVV must be 3 or 4 digits";
    }

    if (!billingData.expiration?.trim()) {
      errors.expiration = "Expiration date is required";
    } else if (!/^\d{2}\/\d{2}$/.test(billingData.expiration.trim())) {
      errors.expiration = "Expiration must be in format: MM/YY";
    }

    if (!billingData.cardholder?.trim()) {
      errors.cardholder = "Cardholder name is required";
    }

    // Billing Address Validation (if not using same as delivery)
    if (!checked) {
      if (!billingData.billingStreet?.trim())
        errors.billingStreet = "Billing street is required";
      if (!billingData.billingCity?.trim())
        errors.billingCity = "Billing city is required";
      if (!billingData.billingState)
        errors.billingState = "Billing state is required";
      if (!billingData.billingZip?.trim()) {
        errors.billingZip = "Billing zip is required";
      } else if (!/^\d{5}$/.test(billingData.billingZip.trim())) {
        errors.billingZip = "Billing zip must be 5 digits";
      }
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePay = async () => {
    // Check if cart is empty
    if (!cartItems || cartItems.length === 0) {
      setToastMessage("Your cart is empty. Please add items before checkout.");
      setShowToast(true);
      return;
    }

    // Validate form
    if (!validateForm()) {
      setToastMessage("Please fix the errors in the form before submitting.");
      setShowToast(true);
      return;
    }

    setIsLoading(true);

    try {
      const productData = cartItems.map((item) => ({
        id: item.productId ?? item.id,
        quantity: item.quantity,
      }));

      const deliveryAddress = {
        firstName: deliveryData.firstName.trim(),
        lastName: deliveryData.lastName.trim(),
        street: deliveryData.street.trim(),
        street2: deliveryData.street2?.trim() || "",
        city: deliveryData.city.trim(),
        state: deliveryData.state,
        zip: deliveryData.zip.trim(),
      };

      const billingAddress = {};
      if (checked) {
        billingAddress.street = deliveryAddress.street;
        billingAddress.street2 = deliveryAddress.street2;
        billingAddress.city = deliveryAddress.city;
        billingAddress.state = deliveryAddress.state;
        billingAddress.zip = deliveryAddress.zip;
      } else {
        billingAddress.street = billingData.billingStreet.trim();
        billingAddress.street2 = billingData.billingStreet2?.trim() || "";
        billingAddress.city = billingData.billingCity.trim();
        billingAddress.state = billingData.billingState;
        billingAddress.zip = billingData.billingZip.trim();
      }
      billingAddress.email = billingData.email.trim();
      billingAddress.phone = billingData.phone.trim();

      const creditCard = {
        cardNumber: billingData.creditCard.trim().replace(/\s/g, ""),
        cvv: billingData.cvv.trim(),
        expiration: billingData.expiration.trim(),
        cardholder: billingData.cardholder.trim(),
      };

      await makePurchase(
        productData,
        deliveryAddress,
        billingAddress,
        creditCard
      );

      // Clear cart after successful purchase
      clearCart();

      // Navigate to confirmation page
      navigate("/confirmation");
    } catch (error) {
      console.error("Purchase failed:", error);
      setToastMessage("Failed to complete purchase. Please try again.");
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.checkoutContainer}>
      <Toast
        show={showToast}
        message={toastMessage}
        onClose={() => setShowToast(false)}
      />

      <div className={`${styles.step} ${styles.order}`}>
        <h3 className={styles.title}>1. Review Order</h3>
        <ReviewOrderWidget deliveryState={deliveryData.state} />
      </div>
      <div className={`${styles.step} ${styles.delivery}`}>
        <h3 className={styles.title}>2. Delivery Address</h3>
        <DeliveryAddress
          onChange={onDeliveryChange}
          deliveryData={deliveryData}
          errors={validationErrors}
        />
        <label htmlFor="useSame" className={styles.sameAddressText}>
          <div className={styles.useSameAddress}>
            <input
              id="useSame"
              onChange={handleCheck}
              type="checkbox"
              checked={checked}
            />
          </div>
          Same Billing Address
        </label>
      </div>
      <div className={`${styles.step} ${styles.payment}`}>
        <h3 className={styles.title}>3. Billing Details</h3>
        <BillingDetails
          onChange={onBillingChange}
          billingData={billingData}
          useShippingForBilling={checked}
          errors={validationErrors}
        />
      </div>
      <div className={styles.payNow}>
        <button
          onClick={() => navigate("/cart")}
          type="button"
          className={styles.cancelButton}
          disabled={isLoading}
        >
          Cancel
        </button>
        <button
          onClick={handlePay}
          type="button"
          className={styles.payButton}
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Complete Purchase"}
        </button>
      </div>
    </div>
  );
};

export default CheckoutPage;
