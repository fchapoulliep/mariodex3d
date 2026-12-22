/**
 * Importing React and the slider CSS.
 */
import React from "react";
import { useParams, Link } from "react-router-dom";
import "../css/slider.css";

import leftArrow from "../assets/arrows/arrowLeft.webp";
import rightArrow from "../assets/arrows/arrowRight.webp";

/**
 * Props for the Slider component.
 */
interface SliderProps {
  direction: "left" | "right";
}

/**
 * Slider component that displays a left or right arrow to navigate between Mario Character.
 * Uses the URL parameter to determine the current Mario Character ID.
 */
const Slider: React.FC<SliderProps> = ({ direction }) => {
  const { marioId } = useParams<{ marioId: string }>();
  const newId = parseInt(marioId || "0") + (direction === "left" ? -1 : 1);

  return (
    <div
      style={{ cursor: "pointer" }}
      id="slider"
      className={`slider-${direction}`}
    >
      <Link
        to={`/${newId}`}
        aria-label={direction === "left" ? "Previous character" : "Next character"}
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {direction === "left" ? (
          <img className={direction} src={leftArrow} alt="" />
        ) : (
          <img className={direction} src={rightArrow} alt="" />
        )}
      </Link>
    </div>
  );
};

export default Slider;
