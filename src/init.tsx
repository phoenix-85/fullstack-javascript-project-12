import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import debug from 'debug';
import i18next from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { Socket } from 'socket.io-client';

import resources from '../public/locales';
import App from './app/App';
import { SocketProvider } from './app/socket';
import { resetChatStore } from './store';

const logSocket = debug('chat:socket');

export const init = async (socket: Socket) => {
  const i18n = i18next.createInstance();

  await i18n.use(initReactI18next).init({
    resources,
    fallbackLng: 'ru',
  });

  resetChatStore();
  socket.on('newMessage', logSocket);

  const client = new QueryClient();

  return (
    <QueryClientProvider client={client}>
      <I18nextProvider i18n={i18n}>
        <SocketProvider value={socket}>
          <App />
        </SocketProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
};

export default init;
