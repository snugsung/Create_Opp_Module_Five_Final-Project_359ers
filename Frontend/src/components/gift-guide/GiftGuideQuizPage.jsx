import { useState } from "react";
import styles from "./GiftGuideQuizPage.module.css";
import { CATEGORY_IMAGES } from "../../utils/constants";

const QUIZ_DATA = [
  {
    id: 1,
    question: "Who are you shopping for?",
    key: "Department",
    choices: [
      { text: "Men", value: "Men" },
      { text: "Women", value: "Women" },
      { text: "Kids", value: "Kids" },
      { text: "Fur Babies", value: "Pets" },
    ],
  },
  {
    id: 2,
    question: "What type of gift are you looking for?",
    key: "Type",
    choices: [
      {
        text: "Clothing",
        value: ["Pant", "Short", "Jacket", "Hoodie", "Tank Top"],
      },
      { text: "Shoes", value: ["Shoe", "Flip Flop"] },
      {
        text: "Sports Equipment",
        value: ["Shin Guard", "Elbow Pad", "Helmet"],
      },
      {
        text: "Accessories (gloves, sunglasses, mitts, etc.)",
        value: [
          "Glove",
          "Sunglasses",
          "Hat",
          "Belt",
          "Headaband",
          "Wristband",
          "Sock",
        ],
      },
      {
        text: "Toys & Treats (for pets)",
        value: ["Food", "Toys", "Accessories", "Health"],
      },
    ],
  },
  {
    id: 3,
    question: "What sport activity do they love most?",
    key: "Category",
    choices: [
      { text: "Running", value: "Running" },
      { text: "Basketball", value: "Basketball" },
      { text: "Football", value: "Football" },
      { text: "Soccer", value: "Soccer" },
      { text: "Baseball", value: "Baseball" },
      { text: "Hockey", value: "Hockey" },
      { text: "Golf", value: "Golf" },
      { text: "Skateboarding", value: "Skateboarding" },
      { text: "Boxing", value: "Boxing" },
      { text: "Weightlifting", value: "Weightlifting" },
      { text: "Not sure / Surprise me", value: "Surprise" },
    ],
  },
  {
    id: 4,
    question: "What's your budget range?",
    key: "Budget",
    choices: [
      { text: "Under $25", value: "low" },
      { text: "$25–$50", value: "medium" },
      { text: "$50–$100", value: "high" },
      { text: "$100+", value: "premium" },
    ],
  },
];

const types = ["Pant", "Short", "Jacket", "Hoodie", "Tank Top"];
const categories = [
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
];
const petsCategories = ["Food", "Toys", "Accessories", "Health"];
const adjectives = [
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
  "Heavy Duty",
];
const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomItem = randomItem;

const GiftGuideQuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productResult, setProductResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const isQuizFinished = currentQuestion >= QUIZ_DATA.length;
  const currentQuestionData = QUIZ_DATA[currentQuestion];

  const handleAnswer = async (key, value) => {
    const newAnswers = { ...answers, [key]: value };
    setAnswers(newAnswers);

    if (currentQuestion < QUIZ_DATA.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setIsLoading(true);
      try {
        const response = await fetch(
          "http://localhost:8085/products/recommendation",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              department:
                newAnswers.Department === "Pets"
                  ? "Pet"
                  : newAnswers.Department,
              category:
                newAnswers.Category === "Surprise"
                  ? randomItem(categories)
                  : newAnswers.Category,
              type: Array.isArray(newAnswers.Type)
                ? randomItem(newAnswers.Type)
                : newAnswers.Type,
              budget: newAnswers.Budget,
            }),
          }
        );
        if (response.ok) {
          const product = await response.json();
          setProductResult(product);
          setIsModalOpen(true);
        } else {
          console.log("No product found in  the database.");
        }
      } catch (error) {
        console.error("Connection to Spring Boot failed:", error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  //   const generateResult = (finalAnswers) => {
  //     const isPetGift = finalAnswers.Department === "Pets";
  //     let finalType, finalCategory;

  //     if (isPetGift) {
  //       //PET PATH
  //       finalType = getRandomItem(finalAnswers.Type);
  //       finalCategory = finalType;
  //     } else {
  //       //HUMAN PATH
  //       finalType = getRandomItem(finalAnswers.Type);
  //       finalCategory =
  //         finalAnswers.Category === "Surprise"
  //           ? getRandomItem(categories)
  //           : finalAnswers.Category;
  //     }
  //     const adjective = getRandomItem(adjectives);
  //     const department = isPetGift ? "Pet" : finalAnswers.Department;
  //     let productName;

  //     if (isPetGift) {
  //       productName = `${adjective} Pet ${finalType}`;
  //     } else {
  //       const departmentLabel = finalAnswers.Department + "'s";
  //       productName = `${adjective} ${departmentLabel} ${finalCategory} ${finalType}`;
  //     }

  //     return {
  //       name: productName,
  //       budget: finalAnswers.Budget,
  //       department: department,
  //       category: finalCategory,
  //       price: finalAnswers.Budget,
  //     };
  //   };

  const getImagePath = (category) => {
    if (category === "Surprise") {
      const allImagePaths = Object.values(CATEGORY_IMAGES);
      return randomItem(allImagePaths);
    }
    if (CATEGORY_IMAGES[category]) {
      return CATEGORY_IMAGES[category];
    }
  };
  const ResultModal = ({ result, onClose }) => {
    if (!result) return null;

    const imagePath = result.image;

    return (
      <div className={styles.modalOverlay}>
        <div className={styles.modalContent}>
          <h2>🎁 Your Gift Suggestion!</h2>
          <img
            src={imagePath}
            alt={result.name}
            className={styles.resultImage}
          />
          <p className={styles.productPrice}>${result.price}</p>
          <h3 className={styles.productName}>{result.name}</h3>
          <p className={styles.resultDetails}>
            ({result.department} Gift, Category: {result.category})
          </p>
          <div className={styles.modalButtonContainer}>
            <button onClick={onClose} className={styles.modalButton}>
              Start New Quiz
            </button>
            <button onClick={onClose} className={styles.modalButton}>
              Browse Products
            </button>
          </div>
        </div>
      </div>
    );
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsModalOpen(false);
    setProductResult(null);
  };

  return (
    <div className={styles.quizPageContainer}>
      <h1>🎁 Gift Guide Quiz</h1>
      <p>
        Welcome! Let's find the perfect gift with just a few quick questions!
      </p>
      {!isQuizFinished && (
        <div className={styles.questionCard}>
          <h2>
            Q{currentQuestionData.id}: {currentQuestionData.question}
          </h2>
          <div className={styles.choicesContainer}>
            {currentQuestionData.choices.map((choice, index) => (
              <button
                key={index}
                className={styles.choiceButton}
                onClick={() =>
                  handleAnswer(currentQuestionData.key, choice.value)
                }
              >
                {choice.text}
              </button>
            ))}
          </div>
        </div>
      )}
      {isLoading && (
        <div className={styles.loadingContainer}>
          <h2>Searching our warehouse...</h2>
        </div>
      )}
      {isModalOpen && (
        <ResultModal result={productResult} onClose={resetQuiz} />
      )}
    </div>
  );
};

export default GiftGuideQuizPage;
