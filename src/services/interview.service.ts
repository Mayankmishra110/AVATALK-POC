import {apiClient} from './apiClient';

interface MeetingTokenResponse {
  token: string;
  wsUrl: string;
}

export const getMeetingToken = async (
  meetingId: string,
): Promise<MeetingTokenResponse> => {
  const {data} = await apiClient.get<MeetingTokenResponse>(
    '/api/v1/interview/meeting/token',
    {
      params: {meetingId},
    },
  );
  return data;
};

