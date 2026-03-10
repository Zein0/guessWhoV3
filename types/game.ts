import { Character } from './board';

export type GameMode = 'offline' | 'online';

export type TurnPhase = 'idle' | 'asking' | 'answering' | 'guessing' | 'result';

export type GameStatus =
  | 'selecting'
  | 'waiting'
  | 'playing'
  | 'reconnecting'
  | 'finished';

export type ClientEvent =
  | { type: 'CREATE_GAME'; boardId: string; playerName: string }
  | { type: 'JOIN_GAME'; gameCode: string; playerName: string }
  | { type: 'REJOIN'; gameCode: string; playerId: string }
  | { type: 'CHARACTER_SELECTED'; characterId: string }
  | { type: 'ASK_QUESTION'; question: string }
  | { type: 'ANSWER_QUESTION'; answer: 'YES' | 'NO' }
  | { type: 'MAKE_GUESS'; characterId: string }
  | { type: 'REMATCH'; boardId?: string }
  | { type: 'LEAVE_GAME' };

export type ServerEvent =
  | { type: 'GAME_CREATED'; gameCode: string; playerId: string }
  | { type: 'OPPONENT_JOINED'; opponentName: string }
  | { type: 'GAME_STATE'; state: GameStateSnapshot }
  | { type: 'BOTH_READY'; characters: Character[] }
  | { type: 'QUESTION_ASKED'; question: string }
  | { type: 'ANSWER_GIVEN'; answer: 'YES' | 'NO' }
  | { type: 'GUESS_MADE'; characterId: string; correct: boolean }
  | { type: 'TURN_CHANGED'; turn: 'YOU' | 'OPPONENT' }
  | { type: 'GAME_OVER'; winner: 'YOU' | 'OPPONENT'; characterId: string }
  | { type: 'OPPONENT_DISCONNECTED' }
  | { type: 'OPPONENT_RECONNECTED' }
  | { type: 'REMATCH_ACCEPTED'; newGameCode: string }
  | { type: 'ERROR'; message: string };

export interface GameStateSnapshot {
  gameCode: string;
  board: Character[];
  currentTurn: 'me' | 'opponent';
  turnPhase: TurnPhase;
  eliminatedIds: string[];
  lastQuestion: string | null;
  lastAnswer: 'YES' | 'NO' | null;
  status: GameStatus;
  opponentName: string;
}

export interface GameStats {
  turnsPlayed: number;
  questionsAsked: number;
  startedAt: number;
}
