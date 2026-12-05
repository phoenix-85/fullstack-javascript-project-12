import { useMutation, useQueryClient } from '@tanstack/react-query';
import filter from 'leo-profanity';

import { renameChannel } from '../api/channels';
import { useActiveChannel } from './useActiveChannel';
import { useToken } from './useToken';

export const useRenameChannel = () => {
  const token = useToken();
  const [channelId] = useActiveChannel();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (name: string) => renameChannel(channelId, filter.clean(name), token),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['channels'] }),
  });
};
