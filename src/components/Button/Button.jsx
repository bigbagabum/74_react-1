import "./styles.css";

function Button({ name, onButtonClick }) {
  return (
    <button className="button" onClick={onButtonClick}>
      {name}
    </button>
  );
}

export default Button;

// props = {
//  name:
//  onButtonClick:
// }

// {name, onButtonClick} = props
