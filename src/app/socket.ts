import { createContext, useContext } from 'react';
import { Socket } from 'socket.io-client';

const SocketContext = createContext<Socket | null>(null);

export const SocketProvider = SocketContext.Provider;

export const useSocket = (): Socket => {
  const socket = useContext(SocketContext);

  if (!socket) {
    throw new Error('useSocket must be used within SocketProvider');
  }

  return socket;
};
