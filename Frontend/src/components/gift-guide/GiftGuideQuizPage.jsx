import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./GiftGuideQuizPage.module.css";

const QUIZ_DATA = [
  {
    id: 1,
    question: "Who are you shopping for?",
    key: "department",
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
    key: "type",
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
    question: "What are they most interested in?",
    key: "category",
    choices: [],
  },
  {
    id: 4,
    question: "What's your budget range?",
    key: "budget",
    choices: [
      { text: "Under $25", value: "low" },
      { text: "$25–$50", value: "medium" },
      { text: "$50–$100", value: "high" },
      { text: "$100+", value: "premium" },
    ],
  },
];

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

const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

const GiftGuideQuizPage = () => {
  const navigate = useNavigate();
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

    let nextQuestion = currentQuestion + 1;

    if (key === "department" && value === "Pets") {
      nextQuestion = 2; //If Fur Babies is selected, skips to Pets categories
    }

    if (nextQuestion < QUIZ_DATA.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setIsLoading(true);
      try {
        const response = await fetch(
          "http://localhost:8085/products/recommendation",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              department: newAnswers.department,
              category:
                newAnswers.category === "Surprise"
                  ? randomItem(categories)
                  : newAnswers.category,
              type: Array.isArray(newAnswers.type)
                ? randomItem(newAnswers.type)
                : newAnswers.type,
              budget: newAnswers.budget,
            }),
          }
        );
        if (response.ok) {
          const product = await response.json();
          setProductResult(product);
          setIsModalOpen(true);
        }
      } catch (error) {
        console.error("Connection failed:", error);
      } finally {
        setIsLoading(false);
      }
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
          <p className={styles.productPrice}>
            ${Number(result.price).toFixed(2)}
          </p>
          <h3 className={styles.productName}>{result.name}</h3>
          <p className={styles.resultDetails}>
            ({result.department} Gift, Category: {result.category})
          </p>
          <div className={styles.modalButtonContainer}>
            <button onClick={onClose} className={styles.modalButton}>
              Start New Quiz
            </button>
            <button
              onClick={() => {
                onClose();
                navigate(`/product/${result.id}`);
              }}
              className={styles.modalButton}
            >
              View Product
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
            {(currentQuestionData.key === "category"
              ? answers.department === "Pets"
                ? petsCategories
                : categories
              : currentQuestionData.choices
            ).map((choice, index) => {
              const label = typeof choice === "string" ? choice : choice.text;
              const val = typeof choice === "string" ? choice : choice.value;

              return (
                <button
                  key={index}
                  className={styles.choiceButton}
                  onClick={() => handleAnswer(currentQuestionData.key, val)}
                >
                  {label}
                </button>
              );
            })}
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
