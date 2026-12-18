import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import { showDeviceDialogAction } from '../../../../common/js/store/actions/dialogs';
import { deleteDeviceAction, runDeviceAction, stopDeviceAction } from '../../../../common/js/store/actions/devices';
import { DIALOG_EDIT, DIALOG_DUPLICATE } from '../../../../common/js/constants/dialogs';
import ItemBrowser from '../ui/ItemBrowser';
import contentRunning from '../../../../common/js/store/selectors/contentRunning';

export default function DevicesBrowser() {
  const devices = useSelector((state) => state.devices);
  const devicesFolders = useSelector((state) => state.devicesFolders);
  const runDevice = useSelector((state) => state.runDevice);
  const isContentRunning = useSelector(contentRunning);

  const dispatch = useDispatch();

  const editPropsCallback = useCallback((id) => {
    const device = devices.find((device) => device.id === id);
    dispatch(showDeviceDialogAction(DIALOG_EDIT, device));
  }, [dispatch, devices]);
  const duplicateCallback = useCallback((id) => {
    const device = devices.find((device) => device.id === id);
    dispatch(showDeviceDialogAction(DIALOG_DUPLICATE, device));
  }, [dispatch, devices]);
  const deleteCallback = useCallback((id) => {
    dispatch(deleteDeviceAction(id));
  }, [dispatch]);
  const runHandler = useCallback((id) => {
    dispatch(runDeviceAction(id));
  }, [dispatch]);
  const stopHandler = useCallback((id) => {
    dispatch(stopDeviceAction());
  }, [dispatch]);

  return (
    <ItemBrowser
      label="device"
      items={devices}
      folders={devicesFolders}
      activeItemId={runDevice}
      editPropsCallback={editPropsCallback}
      duplicateCallback={duplicateCallback}
      deleteCallback={deleteCallback}
      activateCallback={runHandler}
      deactivateCallback={stopHandler}
      enableDelete={!isContentRunning}
    />
  );
}
