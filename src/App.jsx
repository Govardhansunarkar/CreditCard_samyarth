import React, { useRef, useState } from "react";

function App (){

  const [ digit, setDigit ] = useState(["", "", "", ""]);
  const [ save, setSaved ] = useState([]);
  const interRef = useRef([]);

  const handleChange = (index, e) => {
    const value = e.target.value.replace(/\D/g,"");

    const newInput = [...digit];
    newInput[index] = value.slice(0, 4);
    setDigit(newInput);

    if(value.length === 4 && index < 3) {
      interRef.current[index + 1].focus();
    }
  };


  const handleTab = (e, index) => {
    if (e.key === "Backspace" && digit[index] === "" && index > 0){
      interRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const paste = e.clipboardData.getData("text");

    const parts = [
      paste.slice(0, 4),
      paste.slice(4, 8),
      paste.slice(8, 12),
      paste.slice(12, 16),
    ];

    setDigit(parts);
    interRef.current[3].focus();
    e.preventDefault();
  };


  const handleSubmit = (e) => {
    e.preventDefault();
    const fullNumber = digit.join("");
    if( fullNumber.length === 16) {
      setSaved([...save, fullNumber]);
      setDigit(["", "", "", ""]);
      interRef.current[0].focus();
    }else {
      alert("Please enter 16 digits");
    }
  };

  const handleDelete = (index) => {
    const update = save.filter((_, i) => i !== index);
    setSaved(update);
  };


  return (
    <div>
      <h1>Credit card 16 Digits validation</h1>

      <form onSubmit={handleSubmit}>

        {digit.map((val, index) => (
          <input
           key={index}
           type="text"
           value={val}
           ref={(el) => (interRef.current[index] = el)}
           onChange={(e) => handleChange(index, e)}
           onKeyDown={(e) => handleTab(e, index)}
           onPaste={handlePaste}
           maxLength="4"
            />
        ))}

        <button type="submit">Submit</button>
      </form>

      {save.length > 0 && (
        <div>
          <h3>Saved Card</h3>
          <ul>
            {save.map((card, index) => (
              <li key={index}>
                {card.match(/.{1,4}/g).join(" ")} {" "}
                <button onClick={() => handleDelete(index)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App;
