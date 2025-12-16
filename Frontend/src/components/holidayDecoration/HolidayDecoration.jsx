import Lottie from "lottie-react";import holidayAnimation from "../../assets/lottie/christmas-tree.json";
import "./HolidayDecoration.css";

const HolidayDecoration = () => {
  return (
    <div className="holiday-decoration">
      <Lottie
        animationData={holidayAnimation}
        loop={true}
      />
    </div>
  );
};

export default HolidayDecoration;
