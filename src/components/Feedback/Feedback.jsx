import { useState } from "react";
import Button from "../Button/Button";
import "./styles.css";

function Feedback() {
  const [likes, setLikes] = useState(0);
  const [dislikes, setDislikes] = useState(0);

  const resetResults = () => {
    setLikes(0);
    setDislikes(0);
  };

  return (
    <div className="feedback">
      {/* LIKE */}
      <div className="feedback-row">
        <span>{likes}</span>
        <Button
          name="Like"
          onButtonClick={() => setLikes((prev) => prev + 1)}
        />
      </div>

      {/* DISLIKE */}
      <div className="feedback-row">
        <Button
          name="Dislike"
          onButtonClick={() => setDislikes((prev) => prev + 1)}
        />
        <span>{dislikes}</span>
      </div>

      {/* RESET */}
      <Button name="Reset Results" onButtonClick={resetResults} />
    </div>
  );
}

export default Feedback;
