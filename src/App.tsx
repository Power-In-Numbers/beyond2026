import React, { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { TabNode, TabRenderProps, WorkspaceModel } from "react-resizable-panels";
import { Separator, Workspace, TabCloseButton, useParentWorkspace, useWorkspaceRef, useParentTabState, useParentTab, Panel, Group } from "react-resizable-panels"
import type { TabData } from './types/TabData.tsx'
import './App.css'
import { initialModel } from './workspace.tsx'
import type { ContextMenuItem, ContextMenuProps } from './components/contextmenu/ContextMenu.tsx'
import { ContextMenu } from './components/contextmenu/ContextMenu.tsx'
import { characterContextMenu, charDatabaseContextMenu, playerContextMenu } from "./types/contextMenuTypes.tsx";
import { createPortal } from "react-dom";
import type { OpenContextMenu } from "./types/ContextMenu.tsx";
import type { MenuState } from "./components/contextmenu/menustate.tsx";
import { CustomTab } from "./components/customtabs/CustomTab.tsx";
import { TabContent } from "./components/tabcontent/TabContent.tsx";

import './components/tabcontent/tabcontent.css'
function App() {
	const itemClickHandler = (item: ContextMenuItem) => {
		alert(item.caption);
	};
	const [menu, setMenu] = useState<MenuState>(null);
	function handleContextMenu(
		event: React.MouseEvent,
		items: ContextMenuItem[]
	) {
		event.preventDefault();

		setMenu({
			x: event.clientX,
			y: event.clientY,
			items
		});
	}
	function handleTabContextMenu(
		event: React.MouseEvent,
		tab: TabNode<TabData> | undefined = undefined
	) {
		const target = event.target as HTMLElement;
		const character = target.closest("[data-character-id]");
		if(!tab) return
		if(tab["id"] === "OOC") {
			return
		}

		event.preventDefault();
		/* swap with swith later */
		if (character) {
			handleContextMenu(event, characterContextMenu);
			return;
		}

		switch (tab?.data.kind) {
			case "character":
				handleContextMenu(event, charDatabaseContextMenu)
				break;
			case "players":
				handleContextMenu(event, playerContextMenu);
				break;
			default:
				break;
		}

	}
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
					renderTab={(tab, props) => (
						<CustomTab  tab={tab} props={props} handleContext={handleContextMenu} />
					)}
					renderTabContent={(tab) => (
						<div
							style={{ overflow: "hidden" }}
							key={tab.id}
							className="tab-content"
							onContextMenu={(e) => {
								// Delegate to the appropriate context menu logic
								handleTabContextMenu(e, tab);
							}}
						>
							<TabContent tab={tab} contextMenu={handleContextMenu}>

							</TabContent> </div>
					)}
					styles={{
						split: { gap: 3 },
					}}
					style={{ overflow: "hidden" }}
				/>
				{createPortal(
					menu && (
						<ContextMenu
							position={{ x: menu.x, y: menu.y }}
							items={menu.items}
							onItemClicked={itemClickHandler}
							onClose={() => setMenu(null)}
						/>
					),
					document.body
				)}
			</div>
		</>
	)
}


export default App
