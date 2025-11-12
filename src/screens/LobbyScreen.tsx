import React, {useState} from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {tw} from 'react-native-tailwindcss';

import {ErrorBanner} from '../components/ErrorBanner';
import {useConnection} from '../hooks/useConnection';
import {usePermissions} from '../hooks/usePermissions';
import {RootStackParamList} from '../navigation/RootNavigator';
import {colors} from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Lobby'>;

export const LobbyScreen: React.FC<Props> = ({navigation}) => {
  const [meetingId, setMeetingId] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const {requestPermissions, denied, openSettings} = usePermissions();
  const {connect, isLoading, error} = useConnection();

  const handleJoin = async () => {
    setErrorMessage(null);
    const canJoin = await requestPermissions();
    if (!canJoin) {
      setErrorMessage(
        'Camera and microphone permissions are required to join the interview.',
      );
      return;
    }

    try {
      await connect(meetingId.trim());
      navigation.navigate('Call');
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to join the interview.',
      );
    }
  };

  const handlePermissions = () => {
    if (denied) {
      openSettings();
    } else {
      requestPermissions();
    }
  };

  return (
    <KeyboardAvoidingView
      style={[tw.flex1, styles.container]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={styles.content}>
        <Text style={styles.title}>AvaTalk Interview Lobby</Text>
        <Text style={styles.subtitle}>
          Enter your meeting ID to connect with the interviewer.
        </Text>
        <TextInput
          value={meetingId}
          onChangeText={setMeetingId}
          placeholder="Enter meeting ID"
          placeholderTextColor={colors.onSurfaceSecondary}
          autoCapitalize="none"
          style={styles.input}
          returnKeyType="join"
          onSubmitEditing={handleJoin}
        />
        <Pressable
          style={({pressed}) => [
            styles.joinButton,
            pressed ? styles.joinButtonPressed : null,
          ]}
          onPress={handleJoin}>
          <Text style={styles.joinLabel}>
            {isLoading ? 'Joining…' : 'Join Interview'}
          </Text>
        </Pressable>
        {isLoading ? (
          <ActivityIndicator size="large" color={colors.accent} />
        ) : null}
        <ErrorBanner
          message={
            errorMessage ??
            (error ? 'We could not retrieve your meeting token.' : null)
          }
          onRetry={handleJoin}
        />
        <Text style={styles.permissionHint} onPress={handlePermissions}>
          {denied
            ? 'Permissions denied. Tap to open settings.'
            : 'Need to manage permissions? Tap here.'}
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    paddingHorizontal: 24,
    paddingVertical: 48,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    gap: 24,
  },
  title: {
    color: colors.onSurface,
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.onSurfaceSecondary,
    fontSize: 16,
    lineHeight: 22,
  },
  input: {
    backgroundColor: colors.surface,
    color: colors.onSurface,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    fontSize: 16,
  },
  joinButton: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: 'center',
  },
  joinButtonPressed: {
    backgroundColor: colors.primaryDark,
  },
  joinLabel: {
    color: colors.onPrimary,
    fontWeight: '600',
    fontSize: 16,
  },
  permissionHint: {
    color: colors.onSurfaceSecondary,
    textDecorationLine: 'underline',
  },
});

