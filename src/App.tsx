import { useState } from 'react'
import type { TabNode, TabRenderProps, WorkspaceModel } from "react-resizable-panels";
import { Separator, Workspace, TabCloseButton } from "react-resizable-panels"
import type { TabData } from './tabs/TabData.tsx'
import './App.css'
import { initialModel } from './workspace.tsx'
function App() {
  var tabSelected = "commands"
  return (
    <>
      <div className='background_div screen_size'>
        <Workspace className="fill_size"
          classNames={{
            split: "split",
            tabset: "tabset",
            header: "tabset-header",
            tabList: "tab-list",
            // tab: "tab",
            tabPanels: "tab-panels",
          }}
          defaultModel={initialModel}
          tabPlacement="top"
          renderSeparator={(orientation) => (
            <Separator className={`separator separator-${orientation}`} />
          )}
          renderTab={(tab, props) => renderTab(tab, props, tabSelected)}
          renderTabContent={() => <TabContent  />}
          renderTabsetToolbar={() => <TabToolBar></TabToolBar>}
          styles={{
            split: { gap: 3 },
            tabContent: { height: "100%" },
          }}
        />
      </div>
    </>
  )
}

function saveModel(model: WorkspaceModel) {

}

function TabToolBar() {
  return <></>
}

function renderTab(tab: TabNode<TabData>, props: TabRenderProps, selectedTab: String) {
  return (
    <div
      {...props}
      className={`custom-tab ${tab.data.orientation ?? ""} ${selectedTab == tab.data.title ? "selected" : ""}`}
      style={{ ...props.style }}
    >
      <span>{tab.title}</span>
      <TabCloseButton className="tab-close">
        x
      </TabCloseButton>
    </div>
  );
}

function TabContent() {
  return <>
    <div>
      <p>
        bleh
        <button>hhh</button>
      </p>
    </div>
  </>
}

export default App
