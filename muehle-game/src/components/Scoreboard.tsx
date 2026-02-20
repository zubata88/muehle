import React from 'react';
import { Player, Phase } from '../constants';

interface ScoreboardProps {
  wins: { [key in Player]: number };
  currentPlayer: Player;
  phase: Phase;
  piecesToPlace: { [key in Player]: number };
  message: string;
  onReset: () => void;
}

const Scoreboard: React.FC<ScoreboardProps> = ({
  wins,
  currentPlayer,
  phase,
  piecesToPlace,
  message,
  onReset,
}) => {
  return (
    <div className="scoreboard" style={{
      padding: '20px',
      textAlign: 'center',
      backgroundColor: '#f5f5f5',
      borderRadius: '8px',
      marginBottom: '20px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginBottom: '10px' }}>
        <div style={{ fontWeight: 'bold' }}>
          White Wins: {wins[Player.WHITE]}
        </div>
        <div style={{ fontWeight: 'bold' }}>
          Black Wins: {wins[Player.BLACK]}
        </div>
      </div>

      <h3 style={{ margin: '10px 0' }}>
        Current Turn: <span style={{ color: currentPlayer === Player.WHITE ? 'grey' : 'black' }}>{currentPlayer}</span>
      </h3>

      <div style={{ marginBottom: '10px' }}>
        <strong>Phase:</strong> {phase}
      </div>

      {phase === Phase.PLACING && (
        <div style={{ marginBottom: '10px' }}>
          <div>White to place: {piecesToPlace[Player.WHITE]}</div>
          <div>Black to place: {piecesToPlace[Player.BLACK]}</div>
        </div>
      )}

      {message && (
        <div style={{
          padding: '10px',
          backgroundColor: '#e3f2fd',
          borderRadius: '4px',
          color: '#0d47a1',
          marginBottom: '10px'
        }}>
          {message}
        </div>
      )}

      <button
        onClick={onReset}
        style={{
          padding: '8px 16px',
          fontSize: '16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Reset Game
      </button>
    </div>
  );
};

export default Scoreboard;
