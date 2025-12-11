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

  private static final String[] petsCategories = {
      "Food",
      "Toys",
      "Accessories",
      "Health"
  };
  
  private static final String[] petFoodNames = {
      "Premium Chicken Kibble",
      "Salmon & Sweet Potato Meal",
      "Grain-Free Puppy Bites",
      "Organic Dental Chews",
      "Senior Dog Nourish Mix",
      "Cat Tuna Delight Pack",
      "Freeze-Dried Raw Meal"
  };

  private static final String[] petToyNames = {
      "Squeaky Bone Toy",
      "Feather Teaser Wand",
      "Chew Rope Tug",
      "Interactive Treat Ball",
      "Durable Rubber Bone",
      "Cat Laser Pointer",
      "Soft Plush Mouse"
  };

  private static final String[] petAccessoryNames = {
      "Adjustable Nylon Collar",
      "Reflective Harness",
      "Pet Travel Carrier",
      "Stainless Steel Bowl Set",
      "Waterproof Leash",
      "Pet Bed Cushion",
      "Portable Water Bottle"
  };

  private static final String[] petHealthNames = {
      "Joint Support Supplements",
      "Flea & Tick Treatment",
      "Omega-3 Coat Booster",
      "Digestive Probiotic Mix",
      "Pet First Aid Kit",
      "Wound Care Spray",
      "Ear Cleaning Solution"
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
   * @return - a list of Pets products
   */
  public List<Product> generatePetsProducts() {
    return generatePetsProducts(48);
  }

  /**
   * Generates a variable-sized set of Pets products with more variety so the
   * Pets department and filters have richer data to display.
   *
   * @param count how many Pets products to generate
   * @return list of Pets products
   */
  public List<Product> generatePetsProducts(int count) {
    List<Product> pets = new ArrayList<>();
    Random random = new Random();

    for (int i = 0; i < count; i++) {
      // Pick a pets category (Food, Toys, Accessories, Health)
      String category = petsCategories[random.nextInt(petsCategories.length)];

      // Choose a product name based on that category
      String name = pickPetNameForCategory(category, random);

      // Simple descriptive sentence using the name + category
      String description =
          "High-quality " + name + " for your pet's " + category.toLowerCase() + " needs.";

      pets.add(buildPetProduct(category, name, description));
    }

    return pets;
  }

  /**
   * Helper to choose a non-generic product name for a given Pets category.
   */
  private String pickPetNameForCategory(String category, Random random) {
    switch (category) {
      case "Food":
        return petFoodNames[random.nextInt(petFoodNames.length)];
      case "Toys":
        return petToyNames[random.nextInt(petToyNames.length)];
      case "Accessories":
        return petAccessoryNames[random.nextInt(petAccessoryNames.length)];
      case "Health":
      default:
        return petHealthNames[random.nextInt(petHealthNames.length)];
    }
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
