import React from "react";
import styles from "./FormItem.module.css";

/**
 * @name FormItem
 * @description Input field
 * @return component
 */
const FormItem = ({
  onChange,
  value,
  id,
  label,
  placeholder,
  type,
  disabled = false,
  containerClassName = "",
  inputClassName = ""
}) => (
  <div className={`${styles.formItem} ${containerClassName}`}>
    <label className={styles.label} htmlFor={id}>
      {label}
    </label>
    <input
      className={`${styles.input} ${inputClassName}`}
      id={id}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
      value={value}
      disabled={disabled}
    />
  </div>
);

export default FormItem;
