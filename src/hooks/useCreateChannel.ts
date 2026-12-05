import { useMutation, useQueryClient } from '@tanstack/react-query';
import filter from 'leo-profanity';

import { createChannel } from '../api/channels';
import { useToken } from './useToken';

export const useCreateChannel = () => {
  const token = useToken();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => createChannel(filter.clean(name), token),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['channels'] }),
  });
};
