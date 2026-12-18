import React, { useCallback, useMemo } from 'react';
import { remote } from 'electron';
import { Button, Flex, Space, Tag, Typography } from 'antd';
import { PoweroffOutlined } from '@ant-design/icons';

import ManagedTree from '../ui/ManagedTree';
import { deleteWarning } from '../../lib/messageBoxes';

const CustomTitle = ({
  id,
  name,
  label,
  active = false,
  tags = undefined,
  activateCallback = undefined,
  deactivateCallback = undefined,
}) => (
  <Flex justify="space-between">
    <Typography.Text ellipsis type={active ? 'success' : undefined}>{name}</Typography.Text>
    <Space size='small'>
      {tags && tags.map((tag, index) => {
        return (
          <Tag
            key={index}
            bordered={false}
          >
            {tag}
          </Tag>
        );
      })}
      {activateCallback && !active && <Button
        title={`Activate ${label}`}
        size='small'
        icon={<PoweroffOutlined />}
        onClick={(e) => {
          activateCallback(id)
        }}
      />}
      {deactivateCallback && active && <Button
        title={`Deactivate ${label}`}
        danger
        size='small'
        icon={<PoweroffOutlined />}
        onClick={(e) => {
          deactivateCallback(id)
        }}
      />}
    </Space>
  </Flex>
)

export default function ItemBrowser({
  items = [],
  folders = [],
  activeItemId,
  label,
  editCallback,
  editPropsCallback,
  duplicateCallback,
  deleteCallback,
  activateCallback = undefined,
  deactivateCallback = undefined,
  renderDisplayName = undefined,
  enableEdit = true,
  enableDuplicate = true,
  enableDelete = true,
}) {
  const editPropsClickHandler = useCallback((id) => {
    if (editPropsCallback) {
      editPropsCallback?.(id);
    }
  }, [editPropsCallback]);
  const duplicateClickHandler = useCallback((id) => {
    if (duplicateCallback) {
      duplicateCallback(id);
    }
  }, [duplicateCallback]);
  const deleteClickHandler = useCallback((id) => {
    if (deleteCallback) {
      const item = items.find((item) => item.id === id);
      deleteWarning(`Are you sure you want to delete ${item.name}?`, (result) => {
        if (result) {
          deleteCallback(id);
        }
      });
    }
  }, [deleteCallback, items]);
  const nodeContextMenuHandler = useCallback((id) => {
    let template = [];
    if (editPropsCallback) {
      template.push({
        label: `Edit ${label} properties...`,
        click: () => editPropsClickHandler(id),
        enabled: enableEdit,
      });
    }
    if (duplicateCallback) {
      template.push({
        label: `Duplicate ${label}...`,
        click: () => duplicateClickHandler(id),
        enabled: enableDuplicate,
      });
    }
    if (deleteCallback) {
      template.push({
        label: `Delete ${label}...`,
        click: () => deleteClickHandler(id),
        enabled: enableDelete,
      });
    }
    const menu = remote.Menu.buildFromTemplate(template);
    menu.popup();
  }, [editPropsCallback, duplicateCallback, deleteCallback, enableEdit, enableDuplicate, enableDelete]);
  const nodeDoubleClickHandler = useCallback((id) => {
    if (editCallback) {
      editCallback(id);
    }
  }, [editCallback]);

  const treeItems = useMemo(() => {
    return items.map((item) => {
      return {
        ...item,
        active: item.id === activeItemId
      };
    });
  }, [items, activeItemId]);
  const treeFolders = useMemo(() => {
    return folders.map(({ id, name }) => ({
      id,
      key: id,
      label: name,
      hasCaret: true,
      isExpanded: false,
      icon: 'folder-close',
    }))
  }, [folders]);

  const titleRender = useCallback((item) => (
    <CustomTitle
      id={item.id}
      name={renderDisplayName ? renderDisplayName(item) : item.name}
      active={item.active}
      tags={item.tags}
      label={label}
      activateCallback={activateCallback}
      deactivateCallback={deactivateCallback}
    />
  ), [label, activateCallback, deactivateCallback, renderDisplayName])

  return (
    <ManagedTree
      items={treeItems}
      folders={treeFolders}
      titleRender={titleRender}
      contextClickCallback={nodeContextMenuHandler}
      doubleClickCallback={nodeDoubleClickHandler}
    />
  );
}
