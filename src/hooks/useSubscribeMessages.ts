import { useEffect } from 'react';

import { useSocket } from '../app/socket';
import useChatStore from '../store';

export const useSubscribeMessages = () => {
  const socket = useSocket();
  const addMessage = useChatStore((state) => state.addMessage);

  useEffect(() => {
    socket.on('newMessage', addMessage);

    return () => {
      socket.off('newMessage', addMessage);
    };
  }, [socket, addMessage]);
};
