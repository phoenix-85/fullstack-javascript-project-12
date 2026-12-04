import { Box, Button, Loader, Menu, Stack, Text } from '@mantine/core';
import { modals } from '@mantine/modals';
import { notifications } from '@mantine/notifications';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ChannelData } from '../../../api/types';
import { useActiveChannel } from '../../../hooks/useActiveChannel';
import { useDeleteChannel } from '../../../hooks/useDeleteChannel';
import { useFetchChannels } from '../../../hooks/useFetchChannels';

import AddChannelForm from './AddChannelForm';
import RenameChannelForm from './RenameChannelForm';

function ChannelList() {
  const [activeChannelId, setActiveChannel] = useActiveChannel();
  const { data: channels, error, isLoading, isError, isSuccess } = useFetchChannels();
  const { mutate: removeChannel } = useDeleteChannel();
  const { t } = useTranslation();

  const addChannel = () => modals.open({ children: <AddChannelForm /> });

  const renameChannel = (channel: ChannelData) =>
    modals.open({ children: <RenameChannelForm channel={channel} /> });

  const deleteChannel = (channel: ChannelData) =>
    modals.openConfirmModal({
      title: t('channel.actions.removeTitle'),
      children: <Text>{t('channel.actions.removeConfirm', { name: channel.name })}</Text>,
      labels: { confirm: t('ui.buttons.remove'), cancel: t('ui.buttons.cancel') },
      onConfirm: () => {
        removeChannel(channel.id, {
          onSuccess: () => {
            notifications.show({
              message: t('channel.notifications.success.removed'),
            });
            setActiveChannel('1');
          },
          onError: () => {
            notifications.show({
              message: t('channel.notifications.errors.network'),
              color: 'red',
            });
          },
        });
      },
    });

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return <Text>Ошибка загрузки: {error.message}</Text>;
  }

  return (
    <Box bdrs="lg" bg="gray.3" p="xl" h="100%">
      <Stack justify="space-between" h="100%">
        <Stack gap="xs">
          {isSuccess &&
            channels?.map((channel) => (
              <Group key={channel.id} gap="xs" wrap="nowrap">
                <Button
                  bg={channel.id === activeChannelId ? 'white' : 'transparent'}
                  onClick={() => setActiveChannel(channel.id)}
                >
                  # {channel.name}
                </Button>

                <Menu>
                  <Menu.Target>
                    <Button variant="subtle" p="xs" aria-label={t('channel.actions.manage')}>
                      ⋮
                    </Button>
                  </Menu.Target>

                  <Menu.Dropdown>
                    <Menu.Item onClick={() => renameChannel(channel)}>
                      {t('channel.actions.rename')}
                    </Menu.Item>

                    <Menu.Item
                      color="red"
                      disabled={!channel.removable}
                      onClick={() => deleteChannel(channel)}
                    >
                      {t('channel.actions.remove')}
                    </Menu.Item>
                  </Menu.Dropdown>
                </Menu>
              </Group>
            ))}
        </Stack>

        <Button size="xs" onClick={addChannel}>
          +
        </Button>
      </Stack>
    </Box>
  );
}

export default ChannelList;
