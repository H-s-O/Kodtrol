import React, { useState, useMemo, useCallback } from 'react';
import { Tree } from 'antd';

const fieldNames = { title: 'name', key: 'id', children: 'children' }

export default function ManagedTree({
  items = [],
  folders = [],
  contextClickCallback = undefined,
  doubleClickCallback = undefined,
  ...otherProps
}) {
  const initialFoldersStates = useMemo(() => folders.reduce((obj, { id, isExpanded = false }) => ({
    ...obj,
    [id]: isExpanded,
  }), {}), [folders]);

  const [foldersStates, setFoldersStates] = useState(initialFoldersStates);
  const nodeExpandHandler = useCallback(({ id }) => {
    setFoldersStates({
      ...foldersStates,
      [id]: true,
    });
  }, [foldersStates]);
  const nodeCollapseHandler = useCallback(({ id }) => {
    setFoldersStates({
      ...foldersStates,
      [id]: false,
    });
  }, [foldersStates]);
  const rightClickHandler = useCallback(({ node: { key } }) => {
    if (contextClickCallback) {
      contextClickCallback(key)
    }
  }, [contextClickCallback]);

  // const contents = useMemo(() => [
  //   ...folders.map((folder) => {
  //     if (folder.id in foldersStates) {
  //       const isExpanded = foldersStates[folder.id];
  //       return {
  //         ...folder,
  //         isExpanded,
  //         icon: isExpanded ? 'folder-open' : 'folder-close',
  //       }
  //     }
  //     return folder;
  //   }),
  //   ...items,
  // ], [folders, items, foldersStates]);

  return (
    <Tree
      {...otherProps}
      fieldNames={fieldNames}
      treeData={items}
      // checkable={true}
      selectable={false}
      showLine={true}
      blockNode={true}
      motion={false}
      // draggable={true}
      defaultExpandParent={true}
      onRightClick={rightClickHandler}
    // onNodeExpand={nodeExpandHandler}
    // onNodeCollapse={nodeCollapseHandler}
    />
  );
}
