import {useCallback, useEffect, useRef, useState} from 'react';
import Config from 'react-native-config';

interface UseWebSocketOptions {
  meetingId?: string;
  enabled?: boolean;
  onMessage?: (message: string) => void;
}

const RECONNECT_BASE_DELAY_MS = 1000;
const RECONNECT_MAX_DELAY_MS = 10000;

const buildUrl = (meetingId: string) =>
  `${Config.RECORDING_WS_URL?.replace(/\/$/, '')}/${meetingId}`;

export const useWebSocket = ({
  meetingId,
  enabled = false,
  onMessage,
}: UseWebSocketOptions) => {
  const socketRef = useRef<WebSocket | null>(null);
  const reconnectAttempt = useRef(0);
  const [isConnected, setIsConnected] = useState(false);

  const sendMessage = useCallback(
    (message: string) => {
      const ws = socketRef.current;
      if (ws?.readyState === WebSocket.OPEN) {
        ws.send(message);
      }
    },
    [],
  );

  useEffect(() => {
    if (!enabled || !meetingId) {
      return () => undefined;
    }

    let active = true;
    let timeout: ReturnType<typeof setTimeout> | null = null;

    const connect = () => {
      if (!active) {
        return;
      }

      const url = buildUrl(meetingId);
      const ws = new WebSocket(url);
      socketRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        reconnectAttempt.current = 0;
      };

      ws.onmessage = event => {
        onMessage?.(event.data);
      };

      ws.onerror = () => {
        ws.close();
      };

      ws.onclose = () => {
        setIsConnected(false);
        if (!active) {
          return;
        }
        const attempt = reconnectAttempt.current + 1;
        reconnectAttempt.current = attempt;
        const delay = Math.min(
          RECONNECT_BASE_DELAY_MS * 2 ** attempt,
          RECONNECT_MAX_DELAY_MS,
        );
        timeout = setTimeout(connect, delay);
      };
    };

    connect();

    return () => {
      active = false;
      setIsConnected(false);
      if (timeout) {
        clearTimeout(timeout);
      }
      if (socketRef.current) {
        socketRef.current.onclose = null;
        socketRef.current.close();
        socketRef.current = null;
      }
    };
  }, [enabled, meetingId, onMessage]);

  return {
    isConnected,
    sendMessage,
  };
};

