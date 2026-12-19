import React from "react";
import { Tabs } from "antd";

const style = { height: '100%' }
const styles = { body: { height: '100%' }, content: { height: '100%' } }

export default function FullHeightTabs(props) {
  return (
    <Tabs style={style} styles={styles} {...props} />
  )
}
