import {useCallback, useContext} from 'react';
import {useMutation} from '@tanstack/react-query';

import {LiveKitContext} from '../context/LiveKitContext';
import {getMeetingToken} from '../services/interview.service';

export const useConnection = () => {
  const {setConnection, reset, ...settings} = useContext(LiveKitContext);

  const mutation = useMutation({
    mutationKey: ['meeting-token'],
    mutationFn: (meetingId: string) => getMeetingToken(meetingId),
    onSuccess: ({token, wsUrl}, meetingId) => {
      setConnection({
        token,
        wsUrl,
        meetingId,
        shouldConnect: true,
      });
    },
  });

  const connect = useCallback(
    async (meetingId: string) => {
      await mutation.mutateAsync(meetingId);
    },
    [mutation],
  );

  const disconnect = useCallback(() => {
    reset();
  }, [reset]);

  return {
    connect,
    disconnect,
    isLoading: mutation.isPending,
    error: mutation.error,
    settings,
  };
};

