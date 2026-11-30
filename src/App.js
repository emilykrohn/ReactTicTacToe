import { useState } from 'react';

function Square({ value, onSquareClick }) {
  return (
    // Set value of X or O in square when clicked
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

export default function Board() {
  // Keep track of who's turn it is with a state variable
  const [xIsNext, setXIsNext] = useState(true);
  // Create a state of the board that's an array of null values for each square on the board
  const [squares, setSquares] = useState(Array(9).fill(null));

  // Update state of squares array when a square is clicked
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return; // Stops other player from using a square that's already been clicked
    }
    const nextSquares = squares.slice(); // Create a copy of the squares array
    if (xIsNext) {
      nextSquares[i] = 'X'; // Set value of clicked square
    } else {
      nextSquares[i] = 'O'; // Set value of clicked square
    }
    setSquares(nextSquares); // Update state of squares with new array with clicked square value
    setXIsNext(!xIsNext); // Switch turns
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next player: ' + (xIsNext ? 'X' : 'O'); // Display who's turn it is
  }

  return (
    // HTML structure of the board with 3 rows and 3 columns of squares
    <>
    <div className="status">{status}</div>
      <div className="board-row">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
      </div>
      <div className="board-row">
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
      </div>
      <div className="board-row">
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
