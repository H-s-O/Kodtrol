import React, { Children, useCallback, useMemo } from 'react';
import { Tab, Button, NonIdealState, Icon, Intent } from '@blueprintjs/core';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
import useHotkeys from '@reecelucas/react-use-hotkeys';
import { Empty, Typography } from 'antd';

import FullHeightCard from './ui/FullHeightCard';
import ScriptEditorTab from './scripts/ScriptEditorTab';
import FullHeightTabs from './ui/FullHeightTabs';
import { closeScriptAction, saveEditedScriptAction, focusEditedScriptAction, runScriptAction } from '../../../common/js/store/actions/scripts';
import { ICON_SCRIPT } from '../../../common/js/constants/icons';
import { closeWarning } from '../lib/messageBoxes';
import { isMac } from '../../../common/js/lib/platforms';
import { ScriptIcon, ScriptIconRef } from './ui/Icons';
import Placeholder from './ui/Placeholder';
import { presetDarkPalettes } from '@ant-design/colors';

const EmptyDescription = () => (
  <>
    <h2>Script Editor</h2>
    Double-click a script in the script browser to edit it here.
  </>
);

export default function ScriptsEditor() {
  const scripts = useSelector((state) => state.scripts);
  const editScripts = useSelector((state) => state.editScripts);
  const lastEditor = useSelector((state) => state.lastEditor);

  const scriptsNames = useMemo(() => {
    return scripts.reduce((obj, { id, name }) => ({ ...obj, [id]: name }), {});
  }, [scripts]);
  const activeScript = useMemo(() => {
    return editScripts.find(({ active }) => active);
  }, [editScripts]);

  const dispatch = useDispatch();
  const saveHandler = useCallback(() => {
    if (lastEditor && lastEditor.type === 'script' && activeScript && activeScript.changed) {
      dispatch(saveEditedScriptAction(activeScript.id));
    }
  }, [dispatch, activeScript, lastEditor]);
  const saveAndRunHandler = useCallback(() => {
    if (lastEditor && lastEditor.type === 'script' && activeScript) {
      dispatch(saveEditedScriptAction(activeScript.id));
      dispatch(runScriptAction(activeScript.id));
    }
  }, [dispatch, activeScript, lastEditor]);
  const tabEditHandler = useCallback((id, action) => {
    if (action === "remove") {
      const editScript = editScripts.find((script) => script.id === id);
      if (editScript.changed) {
        closeWarning(`Are you sure you want to close "${scriptsNames[id]}"?`, 'Unsaved changes will be lost.', (result) => {
          if (result) {
            dispatch(closeScriptAction(id));
          }
        });
      } else {
        dispatch(closeScriptAction(id));
      }
    }
  }, [dispatch, scriptsNames, editScripts]);
  const tabChangeHandler = useCallback((id) => {
    dispatch(focusEditedScriptAction(id));
  }, [dispatch]);

  useHotkeys(`${isMac ? 'Meta' : 'Control'}+s`, saveHandler);
  useHotkeys(`${isMac ? 'Meta' : 'Control'}+r`, saveAndRunHandler);

  return (
    <FullHeightCard
      className="scripts-tabs"
      size="small"
    >
      {editScripts && editScripts.length ? (
        <FullHeightTabs
          id="scripts_editor"
          activeKey={activeScript ? activeScript.id : undefined}
          onChange={tabChangeHandler}
          size="small"
          type="editable-card"
          hideAdd={true}
          animated={false}
          // @TODO optimize items (memoize?)
          onEdit={tabEditHandler}
          items={
            editScripts.map(({ id, changed }) => ({
              key: id,
              label: scriptsNames[id],
              icon: <ScriptIconRef style={changed ? { color: presetDarkPalettes.yellow.primary } : undefined} />,
              children: (
                <ScriptEditorTab
                  id={id}
                />
              ),
            }))
          }
        />
      ) : (
        <Placeholder
          icon={ScriptIcon}
          description={<EmptyDescription />}
        />
      )
      }
    </FullHeightCard>
  );
}
