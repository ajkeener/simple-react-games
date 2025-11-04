import { useState, useEffect } from "react";

function MatchingGame() {
  // Colors array
  const colors = ["red", "blue", "green", "orange", "purple", "pink", "black"];
  
  const [gameText, setGameText] = useState("");
  const [gameColor, setGameColor] = useState("");
  const [startTime, setStartTime] = useState(0);
  const [result, setResult] = useState(null); 
  // { correct: true/false, time: 0 }

  // Start a new round
  useEffect(() => {
    startNewRound();
  }, []);

  function startNewRound() {
    const text = colors[Math.floor(Math.random() * colors.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    setGameText(text);
    setGameColor(color);
    setResult(null);
    setStartTime(performance.now());
  }

  function handleAnswer(isMatch) {
    const timeTaken = (performance.now() - startTime) / 1000; // in seconds
    const correctAnswer = (gameText === gameColor);
    const wasCorrect = (isMatch === correctAnswer);

    setResult({ correct: wasCorrect, time: timeTaken.toFixed(3) });

    // Start a new round after 2 seconds
    setTimeout(startNewRound, 2000);
  }

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>Color Matching Game</h1>
      <h2 style={{ color: gameColor, fontSize: "2rem" }}>{gameText}</h2>
      
      <div style={{ margin: "20px" }}>
        <button onClick={() => handleAnswer(true)}>Match</button>
        <button onClick={() => handleAnswer(false)} style={{ marginLeft: "10px" }}>
          No Match
        </button>
      </div>

      {result && (
        <div>
          <p>
            {result.time} seconds —{" "}
            {result.correct ? (
              <span style={{ color: "green" }}>Correct!</span>
            ) : (
              <span style={{ color: "red" }}>Wrong!</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
}

function App() {

  return (
    <>
      <MatchingGame />
    </>
  )
}

export default App
