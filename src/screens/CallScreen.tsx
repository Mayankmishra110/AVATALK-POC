import React, {useCallback, useEffect, useMemo, useState} from 'react';
import {SafeAreaView, StyleSheet, Text, View} from 'react-native';
import {LiveKitRoom} from '@livekit/react-native';
import {tw} from 'react-native-tailwindcss';

import {ErrorBanner} from '../components/ErrorBanner';
import {MicButton} from '../components/MicButton';
import {SelfView} from '../components/SelfView';
import {TranscriptPanel} from '../components/TranscriptPanel';
import {useConnection} from '../hooks/useConnection';
import {useTranscripts} from '../hooks/useTranscripts';
import {useSessionStore} from '../state/useSessionStore';
import {colors} from '../theme/colors';

const TranscriptionManager: React.FC<{
  enabled: boolean;
  meetingId?: string;
}> = ({enabled, meetingId}) => {
  useTranscripts({
    enabled,
    meetingId,
  });
  return null;
};

export const CallScreen: React.FC = () => {
  const {disconnect, settings} = useConnection();
  const clearTranscripts = useSessionStore(state => state.clearTranscripts);
  const addTranscript = useSessionStore(state => state.addTranscript);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const roomConfig = useMemo(
    () => ({
      serverUrl: settings.wsUrl,
      token: settings.token,
    }),
    [settings.token, settings.wsUrl],
  );

  const handleDisconnected = useCallback(() => {
    disconnect();
  }, [disconnect]);

  const handleError = useCallback(
    (error: Error) => {
      setErrorMessage(error.message);
      addTranscript(`System: ${error.message}`);
    },
    [addTranscript],
  );

  useEffect(
    () => () => {
      clearTranscripts();
      disconnect();
    },
    [clearTranscripts, disconnect],
  );

  return (
    <SafeAreaView style={[tw.flex1, styles.container]}>
      <Text style={styles.header}>Interview in progress</Text>
      <ErrorBanner message={errorMessage} onRetry={() => setErrorMessage(null)} />
      <LiveKitRoom
        audio
        video
        token={roomConfig.token}
        serverUrl={roomConfig.serverUrl}
        connect={settings.shouldConnect}
        onDisconnected={handleDisconnected}
        onError={handleError}
        roomOptions={{
          adaptiveStream: true,
          dynacast: true,
        }}>
        <TranscriptionManager
          enabled={settings.shouldConnect}
          meetingId={settings.meetingId}
        />
        <View style={styles.room}>
          <View style={styles.preview}>
            <SelfView />
          </View>
          <View style={styles.sidebar}>
            <TranscriptPanel />
            <View style={styles.controls}>
              <MicButton />
            </View>
          </View>
        </View>
      </LiveKitRoom>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingHorizontal: 16,
  },
  header: {
    color: colors.onSurface,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 12,
  },
  room: {
    flex: 1,
    flexDirection: 'column',
    gap: 16,
  },
  preview: {
    flex: 2,
  },
  sidebar: {
    flex: 1,
    gap: 12,
  },
  controls: {
    alignItems: 'center',
  },
});

