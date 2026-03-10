import { useEffect, useRef, useCallback } from 'react';
import { useGameStore } from '../store/gameStore';
import { ClientEvent, ServerEvent } from '../types/game';

const WS_URL = process.env.EXPO_PUBLIC_WS_URL ?? 'ws://localhost:8080';
const MAX_RETRIES = 5;
const BACKOFF_BASE_MS = 1000;

export function useGameSocket() {
  const wsRef = useRef<WebSocket | null>(null);
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isIntentionalClose = useRef(false);

  const { handleServerEvent, gameCode, playerId, setStatus } = useGameStore();

  const connect = useCallback(() => {
    if (!gameCode || !playerId) return;

    const url = `${WS_URL}/ws?gameCode=${gameCode}&playerId=${playerId}`;
    const ws = new WebSocket(url);
    wsRef.current = ws;

    ws.onopen = () => {
      retryCountRef.current = 0;
    };

    ws.onmessage = (event) => {
      try {
        const parsed: ServerEvent = JSON.parse(event.data as string);
        handleServerEvent(parsed);
      } catch {
        // Ignore malformed messages
      }
    };

    ws.onerror = () => {
      // Error will trigger onclose
    };

    ws.onclose = () => {
      if (isIntentionalClose.current) return;

      if (retryCountRef.current < MAX_RETRIES) {
        const delay = BACKOFF_BASE_MS * Math.pow(2, retryCountRef.current);
        retryCountRef.current += 1;
        setStatus('reconnecting');

        retryTimerRef.current = setTimeout(() => {
          connect();
        }, delay);
      }
    };
  }, [gameCode, playerId, handleServerEvent, setStatus]);

  const disconnect = useCallback(() => {
    isIntentionalClose.current = true;
    if (retryTimerRef.current) {
      clearTimeout(retryTimerRef.current);
    }
    wsRef.current?.close();
    wsRef.current = null;
  }, []);

  const send = useCallback((event: ClientEvent) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(event));
    }
  }, []);

  useEffect(() => {
    if (gameCode && playerId) {
      isIntentionalClose.current = false;
      retryCountRef.current = 0;
      connect();
    }

    return () => {
      disconnect();
    };
  }, [gameCode, playerId, connect, disconnect]);

  return { send, disconnect };
}
