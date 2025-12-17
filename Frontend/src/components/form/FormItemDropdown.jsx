import React from "react";
import styles from "./FormItem.module.css";

/**
 * @name FormItemDropdown
 * @description Input field
 * @return component
 */
const FormItemDropdown = ({
  onChange,
  value,
  id,
  label,
  options,
  disabled = false,
  containerClassName = "",
  inputClassName = "",
}) => (
  <div className={`${styles.formItem} ${containerClassName}`}>
    <label className={styles.label} htmlFor={id}>
      {label}
    </label>
    <select
      className={`${styles.input} ${inputClassName}`}
      id={id}
      onChange={onChange}
      value={value}
      disabled={disabled}
    >
      <option value="">Select {label}</option>
      {options.map((optionText) => (
        <option value={optionText} key={optionText}>
          {optionText}
        </option>
      ))}
    </select>
  </div>
);

export default FormItemDropdown;
