package io.catalyte.training.sportsproducts.data;

import io.catalyte.training.sportsproducts.domains.product.Product;
import java.time.LocalDate;
import java.util.ArrayList;
<<<<<<< HEAD
import java.util.Arrays;
import java.util.Collections;
=======
>>>>>>> origin/52_product_modal
import java.util.List;
import java.util.Random;
import java.util.concurrent.ThreadLocalRandom;
import org.apache.commons.lang3.RandomStringUtils;

/**
 * This class provides tools for random generation of products.
 */
public class ProductFactory {

<<<<<<< HEAD
  private static long idCounter = 1;

  private synchronized long generateUniqueId() {
    return idCounter++;
  }

=======
>>>>>>> origin/52_product_modal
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
<<<<<<< HEAD

  private static final String[] departments = {
=======
  private static final String[] demographics = {
>>>>>>> origin/52_product_modal
      "Men",
      "Women",
      "Kids"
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
      "Weightlifting"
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
  public static String getDemographic() {
    Random randomGenerator = new Random();
    return demographics[randomGenerator.nextInt(demographics.length)];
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
<<<<<<< HEAD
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
=======

    List<Product> productList = new ArrayList<>();

    for (int i = 0; i < numberOfProducts; i++) {
      productList.add(createRandomProduct());
    }

    return productList;
>>>>>>> origin/52_product_modal
  }

  /**
   * Uses random generators to build a product.
   *
   * @return - a randomly generated product.
   */
  public Product createRandomProduct() {
    Product product = new Product();
<<<<<<< HEAD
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
=======
    String demographic = ProductFactory.getDemographic();
    product.setCategory("Running");
    product.setType("Short");
>>>>>>> origin/52_product_modal

    product.setDemographic(demographic);
    product.setGlobalProductCode(ProductFactory.getRandomProductId());
    product.setStyleNumber(ProductFactory.getStyleCode());
<<<<<<< HEAD
    product.setActive(true);
=======
>>>>>>> origin/52_product_modal

    Random random = new Random();
    String primaryColor = colors[random.nextInt(colors.length)];
    String secondaryColor = colors[random.nextInt(colors.length)];
    product.setPrimaryColorCode(primaryColor);
    product.setSecondaryColorCode(secondaryColor);

    return product;
  }
}
