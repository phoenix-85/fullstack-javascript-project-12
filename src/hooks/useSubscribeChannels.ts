import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { ChannelData } from '../api/types';
import { useSocket } from '../app/socket';
import useChatStore from '../store';

export const useSubscribeChannels = () => {
  const socket = useSocket();
  const queryClient = useQueryClient();
  const removeMessages = useChatStore((state) => state.removeMessages);

  useEffect(() => {
    const onNewChannel = (channel: ChannelData) => {
      queryClient.setQueryData<ChannelData[]>(['channels'], (channels) => {
        if (!channels || channels.some((c) => c.id === channel.id)) {
          return channels;
        }

        return [...channels, channel];
      });
    };

    const onRenameChannel = (channel: ChannelData) => {
      queryClient.setQueryData<ChannelData[]>(['channels'], (channels) =>
        channels?.map((c) => (c.id === channel.id ? channel : c))
      );
    };

    const onRemoveChannel = ({ id }: Pick<ChannelData, 'id'>) => {
      queryClient.setQueryData<ChannelData[]>(['channels'], (channels) =>
        channels?.filter((c) => c.id !== id)
      );
      removeMessages(id);
    };

    socket.on('newChannel', onNewChannel);
    socket.on('renameChannel', onRenameChannel);
    socket.on('removeChannel', onRemoveChannel);

    return () => {
      socket.off('newChannel', onNewChannel);
      socket.off('renameChannel', onRenameChannel);
      socket.off('removeChannel', onRemoveChannel);
    };
  }, [socket, queryClient, removeMessages]);
};
