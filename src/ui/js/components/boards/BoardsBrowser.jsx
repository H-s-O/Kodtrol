import React, { useCallback } from 'react';
import { useSelector, useDispatch } from "react-redux";

import {
  runBoardAction,
  stopBoardAction,
  editBoardAction,
  deleteBoardAction,
  focusEditedBoardAction,
} from '../../../../common/js/store/actions/boards';
import ItemBrowser from '../ui/ItemBrowser';
import { showBoardDialogAction } from '../../../../common/js/store/actions/dialogs';
import { DIALOG_EDIT, DIALOG_DUPLICATE } from '../../../../common/js/constants/dialogs';
import contentRunning from '../../../../common/js/store/selectors/contentRunning';

export default function BoardsBrowser() {
  const boards = useSelector((state) => state.boards);
  const boardsFolders = useSelector((state) => state.boardsFolders);
  const runBoard = useSelector((state) => state.runBoard);
  const editBoards = useSelector((state) => state.editBoards);
  const isContentRunning = useSelector(contentRunning);

  const dispatch = useDispatch();
  const editCallback = useCallback((id) => {
    if (editBoards.find((board) => board.id === id)) {
      dispatch(focusEditedBoardAction(id));
    } else {
      const board = boards.find((board) => board.id === id);
      dispatch(editBoardAction(id, board));
    }
  }, [dispatch, boards, editBoards]);
  const editPropsCallback = useCallback((id) => {
    const board = boards.find((board) => board.id === id);
    dispatch(showBoardDialogAction(DIALOG_EDIT, board));
  }, [dispatch, boards]);
  const duplicateCallback = useCallback((id) => {
    const board = boards.find((board) => board.id === id);
    dispatch(showBoardDialogAction(DIALOG_DUPLICATE, board));
  }, [dispatch, boards]);
  const deleteCallback = useCallback((id) => {
    dispatch(deleteBoardAction(id));
  }, [dispatch]);
  const runHandler = useCallback((id) => {
    dispatch(runBoardAction(id));
  }, [dispatch]);
  const stopHandler = useCallback((id) => {
    dispatch(stopBoardAction());
  }, [dispatch]);

  return (
    <ItemBrowser
      label="board"
      items={boards}
      folders={boardsFolders}
      activeItemId={runBoard}
      editCallback={editCallback}
      editPropsCallback={editPropsCallback}
      duplicateCallback={duplicateCallback}
      deleteCallback={deleteCallback}
      activateCallback={runHandler}
      deactivateCallback={stopHandler}
      enableDelete={!isContentRunning}
    />
  );
}
