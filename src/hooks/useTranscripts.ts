import {useCallback, useContext, useEffect} from 'react';
import {
  DataPacket_Kind,
  LocalParticipant,
  RemoteParticipant,
  RoomEvent,
  useRoomContext,
} from '@livekit/react-native';

import {LiveKitContext} from '../context/LiveKitContext';
import {useSessionStore} from '../state/useSessionStore';
import {useWebSocket} from './useWebSocket';

const TRANSCRIPT_TOPIC = 'transcript';

interface UseTranscriptsOptions {
  meetingId?: string;
  enabled?: boolean;
}

interface TranscriptPayload {
  message: string;
  author?: string;
  timestamp?: number;
}

const decodePayload = (payload: Uint8Array) => {
  try {
    const json = String.fromCharCode(...payload);
    return JSON.parse(json) as TranscriptPayload;
  } catch (error) {
    return null;
  }
};

export const useTranscripts = (options?: UseTranscriptsOptions) => {
  const {meetingId: contextMeetingId} = useContext(LiveKitContext);
  const meetingId = options?.meetingId ?? contextMeetingId;
  const enabled = options?.enabled ?? false;

  const room = useRoomContext();
  const transcripts = useSessionStore(state => state.transcripts);
  const addTranscript = useSessionStore(state => state.addTranscript);
  const clearTranscripts = useSessionStore(state => state.clearTranscripts);

  const {isConnected: isWebSocketConnected, sendMessage} = useWebSocket({
    meetingId,
    enabled,
    onMessage: addTranscript,
  });

  useEffect(() => {
    if (!enabled || !room) {
      return;
    }

    const handleDataReceived = (
      payload: Uint8Array,
      participant?: RemoteParticipant | LocalParticipant,
      _?: unknown,
      __?: unknown,
      topic?: string,
    ) => {
      if (topic !== TRANSCRIPT_TOPIC) {
        return;
      }
      const data = decodePayload(payload);
      if (data) {
        const prefix = data.author ? `${data.author}: ` : '';
        addTranscript(`${prefix}${data.message}`);
      } else {
        const identity = participant?.identity ?? 'Unknown';
        addTranscript(`${identity}: [unparsable message]`);
      }
    };

    room.on(RoomEvent.DataReceived, handleDataReceived);

    return () => {
      room.off(RoomEvent.DataReceived, handleDataReceived);
    };
  }, [addTranscript, enabled, room]);

  const appendTranscript = useCallback(
    (message: string) => {
      addTranscript(message);
    },
    [addTranscript],
  );

  const sendTranscript = useCallback(
    async (message: string) => {
      if (!room?.localParticipant) {
        return;
      }
      const payload: TranscriptPayload = {
        message,
        timestamp: Date.now(),
        author: room.localParticipant.identity,
      };
      const json = JSON.stringify(payload);
      await room.localParticipant.publishData(json, DataPacket_Kind.RELIABLE, {
        topic: TRANSCRIPT_TOPIC,
      });
      sendMessage(json);
    },
    [room, sendMessage],
  );

  return {
    transcripts,
    appendTranscript,
    sendTranscript,
    clearTranscripts,
    isWebSocketConnected,
  };
};

