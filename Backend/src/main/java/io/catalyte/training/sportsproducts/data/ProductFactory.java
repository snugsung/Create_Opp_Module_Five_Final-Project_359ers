package io.catalyte.training.sportsproducts.data;

import io.catalyte.training.sportsproducts.domains.product.Product;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Random;
import java.util.concurrent.ThreadLocalRandom;
import org.apache.commons.lang3.RandomStringUtils;

/**
 * This class provides tools for random generation of products.
 */
public class ProductFactory {

  private static long idCounter = 1;

  private synchronized long generateUniqueId() {
    return idCounter++;
  }

  private static final String[] colors = {
      "#000000", // white
      "#ffffff", // black
      "#39add1", // light blue
      "#3079ab", // dark blue
      "#c25975", // mauve
      "#e15258", // red
      "#f9845b", // orange
      "#838cc7", // lavender
      "#7d669e", // purple
      "#53bbb4", // aqua
      "#51b46d", // green
      "#e0ab18", // mustard
      "#637a91", // dark gray
      "#f092b0", // pink
      "#b7c0c7"  // light gray
  };

  private static final String[] departments = {
      "Men",
      "Women",
      "Kids"
      // Note: Pets products are generated explicitly, not randomly here,
      // so we don't include "Pets" in this array.
  };

  private static final String[] categories = {
      "Golf",
      "Soccer",
      "Basketball",
      "Hockey",
      "Football",
      "Running",
      "Baseball",
      "Skateboarding",
      "Boxing",
      "Weightlifting",
      "Food",
      "Toys",
      "Accessories",
      "Health"
  };

  // Pets has its own categories: Food, Toys, Accessories, Health.
  // We don't expose this array externally, but we keep the strings consistent
  // with the frontend filters and constants.
  private static final String[] petsCategories = {
      "Food",
      "Toys",
      "Accessories",
      "Health"
  };

  private static final String[] adjectives = {
      "Lightweight",
      "Slim",
      "Shock Absorbing",
      "Exotic",
      "Elastic",
      "Fashionable",
      "Trendy",
      "Next Gen",
      "Colorful",
      "Comfortable",
      "Water Resistant",
      "Wicking",
      "Heavy Duty"
  };

  private static final String[] types = {
      "Pant",
      "Short",
      "Shoe",
      "Glove",
      "Jacket",
      "Tank Top",
      "Sock",
      "Sunglasses",
      "Hat",
      "Helmet",
      "Belt",
      "Visor",
      "Shin Guard",
      "Elbow Pad",
      "Headband",
      "Wristband",
      "Hoodie",
      "Flip Flop",
      "Pool Noodle"
  };

  /**
   * Returns a random demographic from the list of demographics.
   *
   * @return - a demographic string
   */
  public static String getDepartment() {
    Random randomGenerator = new Random();
    return departments[randomGenerator.nextInt(departments.length)];
  }

  /**
   * Generates a random product offering id.
   *
   * @return - a product offering id
   */
  public static String getRandomProductId() {
    return "po-" + RandomStringUtils.random(7, false, true);
  }

  /**
   * Generates a random style code.
   *
   * @return - a style code string
   */
  public static String getStyleCode() {
    return "sc" + RandomStringUtils.random(5, false, true);
  }

  /**
   * Finds a random date between two date bounds.
   *
   * @param startInclusive - the beginning bound
   * @param endExclusive   - the ending bound
   * @return - a random date as a LocalDate
   */
  private static LocalDate between(LocalDate startInclusive, LocalDate endExclusive) {
    long startEpochDay = startInclusive.toEpochDay();
    long endEpochDay = endExclusive.toEpochDay();
    long randomDay = ThreadLocalRandom
        .current()
        .nextLong(startEpochDay, endEpochDay);

    return LocalDate.ofEpochDay(randomDay);
  }

  /**
   * Generates a number of random products based on input.
   *
   * @param numberOfProducts - the number of random products to generate
   * @return - a list of random products
   */
  public List<Product> generateRandomProducts(Integer numberOfProducts) {
    List<Product> productList = new ArrayList<>();
    List<String> shuffledCategories = new ArrayList<>(Arrays.asList(categories));
    Collections.shuffle(shuffledCategories);

    int uniqueCount = Math.min(5, shuffledCategories.size());

    // First 5 products with unique categories
    for (int i = 0; i < uniqueCount && i < numberOfProducts; i++) {
      Product product = createRandomProduct();
      product.setId(generateUniqueId());

      String category = shuffledCategories.get(i);
      product.setCategory(category);
      product.setImage(getImageForCategory(category));

      LocalDate randomDate = between(LocalDate.now().minusDays(5), LocalDate.now());
      product.setReleaseDate(randomDate.toString());

      productList.add(product);
    }

    // Remaining products
    for (int i = uniqueCount; i < numberOfProducts; i++) {
      Product product = createRandomProduct();
      product.setId(generateUniqueId());

      String category = categories[new Random().nextInt(categories.length)];
      product.setCategory(category);
      product.setImage(getImageForCategory(category));

      LocalDate randomDate = between(LocalDate.now().minusDays(60), LocalDate.now().minusDays(6));
      product.setReleaseDate(randomDate.toString());

      productList.add(product);
    }

    return productList;
  }

  private String getImageForCategory(String category) {
    switch (category) {
      case "Golf":
        return "/images/golf2.webp";
      case "Soccer":
        return "/images/soccer2.webp";
      case "Basketball":
        return "/images/basketball2.webp";
      case "Hockey":
        return "/images/hockey2.webp";
      case "Football":
        return "/images/football2.webp";
      case "Running":
        return "/images/running2.webp";
      case "Baseball":
        return "/images/baseball2.webp";
      case "Skateboarding":
        return "/images/skateboarding2.webp";
      case "Boxing":
        return "/images/boxing-mens2.webp";
      case "Weightlifting":
        return "/images/weightlifting-mens2.webp";
      default:
        return "/images/placeholder.webp";
    }
  }

  /**
   * Returns an image path for a Pets category so that each of the four Pets
   * categories has its own image.
   *
   * The file names should correspond to images placed in /public/images on the frontend.
   */
  private String getImageForPetsCategory(String category) {
    switch (category) {
      case "Food":
        return "/images/pets-food.png";
      case "Toys":
        return "/images/pets-toys.png";
      case "Accessories":
        return "/images/pets-accessories.png";
      case "Health":
        return "/images/pets-health.png";
      default:
        return "/images/placeholder.webp";
    }
  }

  /**
   * Generates a small, fixed set of Pets products so the Pets department
   * and Pets filters have data to display.
   *
   * @return - a list of Pets products (one per Pets category)
   */
  public List<Product> generatePetsProducts() {
    List<Product> pets = new ArrayList<>();

    // Create one product for each Pets category:
    // Food, Toys, Accessories, Health.
    pets.add(buildPetProduct(
        "Food",
        "Premium Dog Food",
        "High-protein kibble formulated for active dogs."
    ));

    pets.add(buildPetProduct(
        "Toys",
        "Durable Chew Toy",
        "Tough rubber chew toy to keep your pet entertained."
    ));

    pets.add(buildPetProduct(
        "Accessories",
        "Reflective Pet Harness",
        "Adjustable reflective harness for safe evening walks."
    ));

    pets.add(buildPetProduct(
        "Health",
        "Joint Support Supplements",
        "Daily chewable tablets to support healthy joints."
    ));

    return pets;
  }

  /**
   * Helper to build a single Pets product with the correct department,
   * category, image, and standard fields.
   */
  private Product buildPetProduct(String category, String name, String description) {
    Product product = new Product();
    Random random = new Random();

    product.setId(generateUniqueId());
    product.setDepartment("Pets");
    product.setCategory(category);
    product.setType("Pet " + category);
    product.setName(name);
    product.setDescription(description);

    // Pets products
    LocalDate randomDate = between(LocalDate.now().minusDays(30), LocalDate.now());
    product.setReleaseDate(randomDate.toString());

    product.setPrimaryColorCode(colors[random.nextInt(colors.length)]);
    product.setSecondaryColorCode(colors[random.nextInt(colors.length)]);

    product.setGlobalProductCode(ProductFactory.getRandomProductId());
    product.setStyleNumber(ProductFactory.getStyleCode());
    product.setActive(true);

    // Pets category-specific image
    product.setImage(getImageForPetsCategory(category));

    return product;
  }

  /**
   * Uses random generators to build a product.
   *
   * @return - a randomly generated product.
   */
  public Product createRandomProduct() {
    Product product = new Product();
    Random random = new Random();

    String department = ProductFactory.getDepartment();
    product.setDepartment(department);

    String type = types[random.nextInt(types.length)];
    product.setType(type);

    String adjective = adjectives[random.nextInt(adjectives.length)];
    product.setName(adjective + " " + type);

    product.setDescription(
        " A " + adjective.toLowerCase() + " " + type.toLowerCase()
            + " for " + department.toLowerCase() + ".");

    LocalDate randomDate = between(LocalDate.now().minusDays(60), LocalDate.now());
    product.setReleaseDate(randomDate.toString());

    product.setPrimaryColorCode(colors[random.nextInt(colors.length)]);
    product.setSecondaryColorCode(colors[random.nextInt(colors.length)]);

    product.setGlobalProductCode(ProductFactory.getRandomProductId());
    product.setStyleNumber(ProductFactory.getStyleCode());
    product.setActive(true);

    return product;
  }
}
