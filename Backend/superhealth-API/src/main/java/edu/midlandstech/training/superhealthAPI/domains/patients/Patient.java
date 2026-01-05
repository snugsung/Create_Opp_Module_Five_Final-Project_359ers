package edu.midlandstech.training.superhealthAPI.domains.patients;


import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

@Entity
@Table(name = "patients")
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @NotBlank(message = "First name must not be blank")
    private String firstName;
    @NotBlank(message = "Last name must not be blank")
    private String lastName;
    @Pattern(regexp = "^\\d{3}-]]d{2}-\\d{4}$", message = "SSN must match format DDD-DD-DDDD Ex. 123-45-6789")
    private String ssn;
    @Email
    @Column(unique = true)
    private String email;
    @NotBlank
    private String street;
    @NotBlank
    private String city;
    @NotBlank
    @Size(min = 2, max = 2)
    private String state;
    @Pattern(regexp = "^\\d{5}(?:[-\\s]\\d{4})?$")
    private String postal;
    @NotBlank
    private Number age;
    @NotBlank
    private Number height;
    @NotBlank
    private Number weight;
    @NotBlank
    private String insurance;
    @NotBlank
    private String gender;

    public Patient () {
    }

    public Patient(Long id, String firstName, String lastName, String email, String ssn, String street, String city, String state, Number age, String postal, Number height, String insurance, Number weight, String gender) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.ssn = ssn;
        this.street = street;
        this.city = city;
        this.state = state;
        this.age = age;
        this.postal = postal;
        this.height = height;
        this.insurance = insurance;
        this.weight = weight;
        this.gender = gender;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getSsn() {
        return ssn;
    }

    public void setSsn(String ssn) {
        this.ssn = ssn;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getStreet() {
        return street;
    }

    public void setStreet(String street) {
        this.street = street;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getPostal() {
        return postal;
    }

    public void setPostal(String postal) {
        this.postal = postal;
    }

    public Number getAge() {
        return age;
    }

    public void setAge(Number age) {
        this.age = age;
    }

    public Number getHeight() {
        return height;
    }

    public void setHeight(Number height) {
        this.height = height;
    }

    public Number getWeight() {
        return weight;
    }

    public void setWeight(Number weight) {
        this.weight = weight;
    }

    public String getInsurance() {
        return insurance;
    }

    public void setInsurance(String insurance) {
        this.insurance = insurance;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
