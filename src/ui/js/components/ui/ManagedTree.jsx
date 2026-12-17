import React, { useState, useMemo, useCallback } from 'react';
import { Tree } from 'antd';

export default function ManagedTree({
  items = [],
  folders = [],
  contextClickCallback = undefined,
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
    contextClickCallback?.(key)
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

  const treeData = useMemo(() => items.map((item) => {
    console.log(item)
    return { key: item.id, title: item.id }
  }), [items])

  return (
    <Tree
      // {...otherProps}
      treeData={treeData}
      selectable={false}
      onRightClick={rightClickHandler}
    // onNodeExpand={nodeExpandHandler}
    // onNodeCollapse={nodeCollapseHandler}
    />
  );
}
