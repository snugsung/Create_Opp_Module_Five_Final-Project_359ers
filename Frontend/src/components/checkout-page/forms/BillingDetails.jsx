import FormItem from "../../form/FormItem";
import FormItemDropdown from "../../form/FormItemDropdown";
import styles from "./DeliveryAddress.module.css";

/**
 * @name BillingDetails
 * @description Allows entry of Billing Details
 * @return component
 */
const BillingDetails = ({
  onChange,
  billingData,
  useShippingForBilling,
  errors = {},
  mode = "billing", 
}) => {
  const usStates = [
    "Alabama", "Alaska", "American Samoa", "Arizona", "Arkansas", "California",
    "Colorado", "Connecticut", "Delaware", "District of Columbia",
    "Federated States of Micronesia", "Florida", "Georgia", "Guam", "Hawaii",
    "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana",
    "Maine", "Marshall Islands", "Maryland", "Massachusetts", "Michigan",
    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada",
    "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina",
    "North Dakota", "Northern Mariana Islands", "Ohio", "Oklahoma", "Oregon",
    "Palau", "Pennsylvania", "Puerto Rico", "Rhode Island", "South Carolina",
    "South Dakota", "Tennessee", "Texas", "Utah", "Vermont", "Virgin Island",
    "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming",
  ];

  if (mode === "payment") {
    return (
      <div className={styles.paymentGrid}>
        <div className={styles.fullSpan}>
          <FormItem
            type="text"
            id="cardholder"
            label="Cardholder Name"
            onChange={onChange}
            value={billingData.cardholder || ""}
          />
          {errors.cardholder && (
            <p className={styles.errorText}>{errors.cardholder}</p>
          )}
        </div>

        <div className={styles.fullSpan}>
          <FormItem
            placeholder="e.g. 1234567812345678"
            type="text"
            id="creditCard"
            label="Credit Card"
            onChange={onChange}
            value={billingData.creditCard || ""}
          />
          {errors.creditCard && (
            <p className={styles.errorText}>{errors.creditCard}</p>
          )}
        </div>

        <div>
          <FormItem
            placeholder="e.g. 05/21"
            type="text"
            id="expiration"
            label="Expiration"
            onChange={onChange}
            value={billingData.expiration || ""}
          />
          {errors.expiration && (
            <p className={styles.errorText}>{errors.expiration}</p>
          )}
        </div>

        <div>
          <FormItem
            placeholder="e.g. 555"
            type="text"
            id="cvv"
            label="CVV"
            onChange={onChange}
            value={billingData.cvv || ""}
          />
          {errors.cvv && <p className={styles.errorText}>{errors.cvv}</p>}
        </div>
      </div>
    );
  }

  // Billing Address 
  return (
    <div className={styles.deliveryAddress}>
      <FormItem
        type="text"
        id="billingFirstName"
        label="First Name"
        onChange={onChange}
        value={billingData.billingFirstName || ""}
        disabled={useShippingForBilling}
      />
      {errors.billingFirstName && (
        <p className={styles.errorText}>{errors.billingFirstName}</p>
      )}

      <FormItem
        type="text"
        id="billingLastName"
        label="Last Name"
        onChange={onChange}
        value={billingData.billingLastName || ""}
        disabled={useShippingForBilling}
      />
      {errors.billingLastName && (
        <p className={styles.errorText}>{errors.billingLastName}</p>
      )}

      <FormItem
        placeholder="e.g. 123 Sesame Street"
        type="text"
        id="billingStreet"
        label="Street"
        onChange={onChange}
        value={billingData.billingStreet || ""}
        disabled={useShippingForBilling}
      />
      {errors.billingStreet && (
        <p className={styles.errorText}>{errors.billingStreet}</p>
      )}

      <FormItem
        placeholder="e.g. Unit #1"
        type="text"
        id="billingStreet2"
        label="Street 2 (Optional)"
        onChange={onChange}
        value={billingData.billingStreet2 || ""}
        disabled={useShippingForBilling}
      />

      <FormItem
        type="text"
        id="billingCity"
        label="City"
        onChange={onChange}
        value={billingData.billingCity || ""}
        disabled={useShippingForBilling}
      />
      {errors.billingCity && (
        <p className={styles.errorText}>{errors.billingCity}</p>
      )}

      <FormItemDropdown
        id="billingState"
        label="State"
        onChange={onChange}
        value={billingData.billingState || ""}
        options={usStates}
        disabled={useShippingForBilling}
      />
      {errors.billingState && (
        <p className={styles.errorText}>{errors.billingState}</p>
      )}

      <FormItem
        placeholder="e.g. 12345"
        type="text"
        id="billingZip"
        label="Zip"
        onChange={onChange}
        value={billingData.billingZip || ""}
        disabled={useShippingForBilling}
      />
      {errors.billingZip && (
        <p className={styles.errorText}>{errors.billingZip}</p>
      )}
    </div>
  );
};

export default BillingDetails;
