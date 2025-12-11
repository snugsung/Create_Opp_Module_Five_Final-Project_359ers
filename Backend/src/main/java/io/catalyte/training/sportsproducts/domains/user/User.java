package io.catalyte.training.sportsproducts.domains.user;

import com.fasterxml.jackson.annotation.JsonIgnore;
import javax.persistence.*;

/**
 * User entity in database
 */
@Entity
@Table(name = "users")
public class User {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  Long id;
  String email;

  @JsonIgnore
  @Column(nullable = true)
  String password;

  String authType;
  String role;
  String firstName;
  String lastName;
  String address;
  String phoneNumber;
  String profileImage;

  public User() {}

  public User(Long id, String email, String password, String authType, String role, String firstName, String lastName) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.authType = authType;
    this.role = role;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public User(String email, String password, String authType, String role, String firstName, String lastName) {
    this.email = email;
    this.password = password;
    this.authType = authType;
    this.role = role;
    this.firstName = firstName;
    this.lastName = lastName;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getEmail() {
    return email;
  }

  public void setEmail(String email) {
    this.email = email;
  }

  public String getPassword() {
    return password;
  }

  public void setPassword(String password) {
    this.password = password;
  }

  public String getAuthType() {
    return authType;
  }

  public void setAuthType(String authType) {
    this.authType = authType;
  }

  public String getRole() {
    return role;
  }

  public void setRole(String role) {
    this.role = role;
  }

  public String getFirstName() {
    return firstName;
  }

  public void setFirstName(String firstName) {
    this.firstName = firstName;
  }

  public String getLastName() {
    return lastName;
  }

  public void setLastName(String lastName) {
    this.lastName = lastName;
  }

  public String getAddress() {
    return address;
  }

  public void setAddress(String address) {
    this.address = address;
  }

  public String getPhoneNumber() {
    return phoneNumber;
  }

  public void setPhoneNumber(String phoneNumber) {
    this.phoneNumber = phoneNumber;
  }

  public String getProfileImage() {
    return profileImage;
  }

  public void setProfileImage(String profileImage) {
    this.profileImage = profileImage;
  }

  @Override
  public String toString() {
    return "User{" +
        "id=" + id +
        ", email='" + email + '\'' +
        ", authType='" + authType + '\'' +
        ", role='" + role + '\'' +
        ", firstName='" + firstName + '\'' +
        ", lastName='" + lastName + '\'' +
        ", address='" + address + '\'' +
            ", phoneNumber='" + phoneNumber + '\'' +
            ", profileImage='" + profileImage + '\'' +
        '}';
  }
}
