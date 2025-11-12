import React from 'react';
import {StyleSheet, View} from 'react-native';
import {
  ParticipantView,
  Track,
  useLocalParticipant,
  useParticipants,
} from '@livekit/react-native';
import {tw} from 'react-native-tailwindcss';

import {colors} from '../theme/colors';

export const SelfView: React.FC = () => {
  const {localParticipant} = useLocalParticipant();
  const participants = useParticipants();

  const remoteParticipants = participants.filter(
    participant => participant.sid !== localParticipant?.sid,
  );

  const renderParticipant = (participantSid: string, isLocal = false) => (
    <ParticipantView
      key={participantSid}
      participantSid={participantSid}
      track={Track.Source.Camera}
      mirror={isLocal}
      style={[tw.flex1, styles.video]}
    />
  );

  return (
    <View style={[tw.flex1, styles.container]}>
      {localParticipant?.sid ? renderParticipant(localParticipant.sid, true) : null}
      {remoteParticipants.map(participant => renderParticipant(participant.sid))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
  },
  video: {
    minHeight: 220,
  },
});

