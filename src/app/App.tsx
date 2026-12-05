import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';
import '@mantine/notifications/styles.css';
import { ModalsProvider } from '@mantine/modals';
import { DataRouter, RouterProvider } from 'react-router';

type AppProps = {
  router: DataRouter;
};

const App = ({ router }: AppProps) => (
  <MantineProvider>
    <ModalsProvider>
      <RouterProvider router={router} />
    </ModalsProvider>
  </MantineProvider>
);

export default App;
