import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import debug from 'debug';
import i18next from 'i18next';
import { I18nextProvider, initReactI18next } from 'react-i18next';
import { Socket } from 'socket.io-client';

import App from './app/App';
import { createAppRouter } from './app/router';
import { SocketProvider } from './app/socket';
import resources from './locales';
import { resetChatStore } from './store';

const logSocket = debug('chat:socket');

const init = async (socket: Socket) => {
  const i18n = i18next.createInstance();

  await i18n.use(initReactI18next).init({
    resources,
    fallbackLng: 'ru',
  });

  resetChatStore();
  socket.on('newMessage', logSocket);

  const client = new QueryClient();
  const router = createAppRouter();

  return (
    <QueryClientProvider client={client}>
      <I18nextProvider i18n={i18n}>
        <SocketProvider value={socket}>
          <App router={router} />
        </SocketProvider>
      </I18nextProvider>
    </QueryClientProvider>
  );
};

export default init;
