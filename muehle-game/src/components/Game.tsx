import React, { useState, useCallback } from 'react';
import Board from './Board';
import Scoreboard from './Scoreboard';
import { Player, Phase, ADJACENCY, MILLS } from '../constants';
import './Game.css';

interface GameProps {
  wins: { [key in Player]: number };
  onWin: (winner: Player) => void;
}

const Game: React.FC<GameProps> = ({ wins, onWin }) => {
  const [boardState, setBoardState] = useState<(Player | null)[]>(Array(24).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>(Player.WHITE);
  const [phase, setPhase] = useState<Phase>(Phase.PLACING);
  const [piecesToPlace, setPiecesToPlace] = useState({ [Player.WHITE]: 9, [Player.BLACK]: 9 });
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<number[]>([]);
  const [message, setMessage] = useState<string>('White to place a piece.');

  const getOpponent = (player: Player) => player === Player.WHITE ? Player.BLACK : Player.WHITE;

  const checkMill = useCallback((index: number, board: (Player | null)[], player: Player) => {
    return MILLS.filter(mill => mill.includes(index)).some(mill =>
      mill.every(pos => board[pos] === player)
    );
  }, []);

  const hasLegalMoves = useCallback((player: Player, board: (Player | null)[]) => {
    // If placing phase, legal if pieces left
    // But this function is mostly for moving phase check

    // Find all pieces of player
    const playerPieces = board.map((p, i) => p === player ? i : -1).filter(i => i !== -1);

    if (playerPieces.length === 3) {
       // Flying: if there is any empty spot
       return board.some(p => p === null);
    }

    // Normal moving: check adjacent empty spots
    for (const pieceIndex of playerPieces) {
      const neighbors = ADJACENCY[pieceIndex];
      if (neighbors.some(neighbor => board[neighbor] === null)) {
        return true;
      }
    }
    return false;
  }, []);

  const handleNodeClick = (index: number) => {
    if (phase === Phase.GAME_OVER) return;

    if (phase === Phase.PLACING) {
      if (boardState[index] !== null) return;

      const newBoard = [...boardState];
      newBoard[index] = currentPlayer;
      setBoardState(newBoard);

      const newPiecesToPlace = { ...piecesToPlace };
      newPiecesToPlace[currentPlayer] -= 1;
      setPiecesToPlace(newPiecesToPlace);

      if (checkMill(index, newBoard, currentPlayer)) {
        setPhase(Phase.REMOVING);
        setMessage(`Mill formed! ${currentPlayer}, remove an opponent's piece.`);
      } else {
        // Switch turn
        const nextPlayer = getOpponent(currentPlayer);
        let nextPhase = Phase.PLACING;
        if (newPiecesToPlace[nextPlayer] > 0) {
            nextPhase = Phase.PLACING;
        } else {
            // Check if next player has pieces on board
            const count = newBoard.filter(p => p === nextPlayer).length;
            if (count === 3) nextPhase = Phase.FLYING;
            else nextPhase = Phase.MOVING;
        }

        setCurrentPlayer(nextPlayer);
        setPhase(nextPhase);
        setMessage(`${nextPlayer}'s turn to ${nextPhase === Phase.PLACING ? 'place' : 'move'}.`);
      }

    } else if (phase === Phase.MOVING || phase === Phase.FLYING) {
      if (boardState[index] === currentPlayer) {
        // Select piece
        setSelectedPiece(index);
        // Calculate possible moves
        if (phase === Phase.FLYING) {
           const moves = boardState.map((p, i) => p === null ? i : -1).filter(i => i !== -1);
           setPossibleMoves(moves);
        } else {
           const neighbors = ADJACENCY[index];
           const moves = neighbors.filter(n => boardState[n] === null);
           setPossibleMoves(moves);
        }
      } else if (boardState[index] === null && selectedPiece !== null && possibleMoves.includes(index)) {
        // Move piece
        const newBoard = [...boardState];
        newBoard[selectedPiece] = null;
        newBoard[index] = currentPlayer;
        setBoardState(newBoard);

        if (checkMill(index, newBoard, currentPlayer)) {
           setPhase(Phase.REMOVING);
           setMessage(`Mill formed! ${currentPlayer}, remove an opponent's piece.`);
           setSelectedPiece(null);
           setPossibleMoves([]);
        } else {
           // Switch turn
           const nextPlayer = getOpponent(currentPlayer);
           // Check if next player loses
           if (piecesToPlace[nextPlayer] === 0) {
               const count = newBoard.filter(p => p === nextPlayer).length;
               if (count < 3) {
                   setMessage(`${currentPlayer} wins! ${nextPlayer} has fewer than 3 pieces.`);
                   setPhase(Phase.GAME_OVER);
                   onWin(currentPlayer);
                   return;
               }
               if (!hasLegalMoves(nextPlayer, newBoard)) {
                   setMessage(`${currentPlayer} wins! ${nextPlayer} has no legal moves.`);
                   setPhase(Phase.GAME_OVER);
                   onWin(currentPlayer);
                   return;
               }
           }

           let nextPhase = Phase.MOVING;
           const count = newBoard.filter(p => p === nextPlayer).length;
           if (count === 3) nextPhase = Phase.FLYING;

           setCurrentPlayer(nextPlayer);
           setPhase(nextPhase);
           setMessage(`${nextPlayer}'s turn to ${nextPhase === Phase.FLYING ? 'fly' : 'move'}.`);
           setSelectedPiece(null);
           setPossibleMoves([]);
        }
      }
    } else if (phase === Phase.REMOVING) {
      if (boardState[index] === getOpponent(currentPlayer)) {
        // Check if piece is in a mill
        const isPieceInMill = checkMill(index, boardState, getOpponent(currentPlayer));

        // Rule: Can remove piece from mill ONLY if all opponent pieces are in mills
        const opponent = getOpponent(currentPlayer);
        const opponentPiecesIndices = boardState.map((p, i) => p === opponent ? i : -1).filter(i => i !== -1);
        const allInMills = opponentPiecesIndices.every(i => checkMill(i, boardState, opponent));

        if (isPieceInMill && !allInMills) {
          setMessage('Cannot remove a piece from a mill unless all opponent pieces are in mills.');
          return;
        }

        const newBoard = [...boardState];
        newBoard[index] = null;
        setBoardState(newBoard);

        // Switch turn and check win
        const nextPlayer = getOpponent(currentPlayer);

        // Check win conditions immediately after removal
        // 1. Opponent has < 3 pieces (and no pieces to place)
        const opponentRemaining = newBoard.filter(p => p === opponent).length;
        if (piecesToPlace[opponent] === 0 && opponentRemaining < 3) {
            setMessage(`${currentPlayer} wins! ${opponent} has fewer than 3 pieces.`);
            setPhase(Phase.GAME_OVER);
            onWin(currentPlayer);
            return;
        }

        // 2. Opponent has no legal moves
        if (piecesToPlace[opponent] === 0 && !hasLegalMoves(opponent, newBoard)) {
             setMessage(`${currentPlayer} wins! ${opponent} has no legal moves.`);
             setPhase(Phase.GAME_OVER);
             onWin(currentPlayer);
             return;
        }

        let nextPhase = Phase.PLACING;
        if (piecesToPlace[nextPlayer] > 0) {
            nextPhase = Phase.PLACING;
        } else {
            const count = newBoard.filter(p => p === nextPlayer).length;
            if (count === 3) nextPhase = Phase.FLYING;
            else nextPhase = Phase.MOVING;
        }

        setCurrentPlayer(nextPlayer);
        setPhase(nextPhase);
        setMessage(`Piece removed. ${nextPlayer}'s turn to ${nextPhase === Phase.PLACING ? 'place' : 'move'}.`);
      }
    }
  };

  const handleReset = () => {
    setBoardState(Array(24).fill(null));
    setCurrentPlayer(Player.WHITE);
    setPhase(Phase.PLACING);
    setPiecesToPlace({ [Player.WHITE]: 9, [Player.BLACK]: 9 });
    setSelectedPiece(null);
    setPossibleMoves([]);
    setMessage('New Game. White to place a piece.');
  };

  return (
    <div className="game-container">
      <Scoreboard
        wins={wins}
        currentPlayer={currentPlayer}
        phase={phase}
        piecesToPlace={piecesToPlace}
        message={message}
        onReset={handleReset}
      />
      <Board
        boardState={boardState}
        possibleMoves={possibleMoves}
        selectedPiece={selectedPiece}
        onNodeClick={handleNodeClick}
      />
    </div>
  );
};

export default Game;
