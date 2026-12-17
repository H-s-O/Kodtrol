import React from "react";
import { Tabs } from "antd";

const style = { height: '100%' }
const styles = { body: { height: '100%' }, content: { height: '100%' } } // @FIXME not supported in antd 5.x

export default function FullHeightTabs(props) {
  return (
    <Tabs style={style} styles={styles} {...props} />
  )
}
