import React, { useCallback } from 'react';
import { Button, ConfigProvider, Flex, Space, theme, Typography } from 'antd';

import { APP_NAME } from '../../common/js/constants/app';
import FullHeightCard from './components/ui/FullHeightCard';
import { ipcRendererSend } from './lib/ipcRenderer';
import { TRIGGER_CREATE_PROJECT, TRIGGER_QUIT, TRIGGER_LOAD_PROJECT } from '../../common/js/constants/events';
import AntdCompatWrapper from './AntdCompatWrapper';

const containerStyle = {
  height: '100%'
}
const subtitleStyle = {
  margin: 0
}
const buttonsStyle = {
  marginTop: '40px',
}

export default function SplashWindow() {
  const createClickHandler = useCallback(() => {
    ipcRendererSend(TRIGGER_CREATE_PROJECT);
  }, []);
  const loadClickHandler = useCallback(() => {
    ipcRendererSend(TRIGGER_LOAD_PROJECT);
  }, []);
  const quitClickHandler = useCallback(() => {
    ipcRendererSend(TRIGGER_QUIT);
  }, []);

  return (
    <AntdCompatWrapper>
      <ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>
        <FullHeightCard>
          <Flex vertical align='center' justify='center' style={containerStyle}>
            <Typography.Title>{APP_NAME} [beta 1]</Typography.Title>
            <Typography.Title level={3} type='secondary' style={subtitleStyle}>Scripted show control</Typography.Title>
            <Space size='small' align='center' style={buttonsStyle}>
              <Button
                size="large"
                type="primary"
                onClick={createClickHandler}
              >
                Create project...
              </Button>
              <Button
                size="large"
                type="primary"
                onClick={loadClickHandler}
              >
                Open project...
              </Button>
              <Button
                size='large'
                onClick={quitClickHandler}
              >
                Quit
              </Button>
            </Space>
          </Flex>
        </FullHeightCard>
      </ConfigProvider>
    </AntdCompatWrapper>
  );
}
