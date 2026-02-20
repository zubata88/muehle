import React from 'react';
import './Board.css';
import { POSITIONS, Player } from '../constants';

interface BoardProps {
  boardState: (Player | null)[]; // Array of 24 positions
  possibleMoves: number[]; // Indices of valid moves for current player
  selectedPiece: number | null; // Currently selected piece index
  onNodeClick: (index: number) => void;
}

const Board: React.FC<BoardProps> = ({
  boardState,
  possibleMoves,
  selectedPiece,
  onNodeClick,
}) => {
  return (
    <div className="board-container">
      {/* SVG for board lines */}
      <svg className="board-lines" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* Outer Square */}
        <rect x="0" y="0" width="100" height="100" fill="none" stroke="black" strokeWidth="1" />
        {/* Middle Square */}
        <rect x="16.66" y="16.66" width="66.66" height="66.66" fill="none" stroke="black" strokeWidth="1" />
        {/* Inner Square */}
        <rect x="33.33" y="33.33" width="33.33" height="33.33" fill="none" stroke="black" strokeWidth="1" />

        {/* Cross Connections */}
        {/* Top */}
        <line x1="50" y1="0" x2="50" y2="33.33" stroke="black" strokeWidth="1" />
        {/* Bottom */}
        <line x1="50" y1="66.66" x2="50" y2="100" stroke="black" strokeWidth="1" />
        {/* Left */}
        <line x1="0" y1="50" x2="33.33" y2="50" stroke="black" strokeWidth="1" />
        {/* Right */}
        <line x1="66.66" y1="50" x2="100" y2="50" stroke="black" strokeWidth="1" />
      </svg>

      {/* Nodes */}
      {POSITIONS.map((pos, index) => {
        const player = boardState[index];
        const isSelected = selectedPiece === index;
        const isPossibleMove = possibleMoves.includes(index);

        let className = 'node';
        if (player === Player.WHITE) className += ' white';
        else if (player === Player.BLACK) className += ' black';
        else className += ' empty';

        if (isSelected) className += ' selected';
        if (isPossibleMove) className += ' possible-move';

        return (
          <div
            key={index}
            className={className}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
            }}
            onClick={() => onNodeClick(index)}
            data-testid={`node-${index}`}
          />
        );
      })}
    </div>
  );
};

export default Board;
