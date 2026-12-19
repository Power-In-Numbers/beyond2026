import React, { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { TabNode, TabRenderProps, WorkspaceModel } from "react-resizable-panels";
import { Separator, Workspace, TabCloseButton, useParentWorkspace, useWorkspaceRef, useParentTabState, useParentTab } from "react-resizable-panels"
import type { TabData } from './tabs/TabData.tsx'
import './App.css'
import { initialModel } from './workspace.tsx'
import type { ContextMenuItem, ContextMenuProps } from './tabs/ContextMenu.tsx'
import { ContextMenu } from './tabs/ContextMenu.tsx'
import { characterContextMenu, charDatabaseContextMenu, playerContextMenu } from "./contextMenuTypes/contextMenuTypes.tsx";
import { createPortal } from "react-dom";


type MenuState = {
	x: number;
	y: number;
	items: ContextMenuItem[];
} | null;

type OpenContextMenu = (
	event: React.MouseEvent,
	items: ContextMenuItem[]
) => void;

type CharEntryInfo = {
	character_name: string,
	image: string
}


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
		event.preventDefault();
		/* swap with swith later */
		if(character) {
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
						<CustomTab tab={tab} props={props} handleContext={handleContextMenu} />
					)}
					renderTabContent={(tab) => (
						<div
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
					renderTabsetToolbar={() => <TabToolBar></TabToolBar>}
					styles={{
						split: { gap: 3 },
						tabContent: { height: "100%" },
					}}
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



function TabToolBar() {
	return <></>
}


function CustomTab({
	tab,
	props,
	handleContext
}: {
	tab: TabNode<TabData>;
	props: TabRenderProps;
	handleContext: OpenContextMenu;
}) {
	return (
		<div
			{...props}
			className={`custom-tab ${tab.data.orientation ?? ""}`}
			style={{ ...props.style }}
		>
			<span>{tab.title}</span>
			<TabCloseButton className="tab-close">
				x
			</TabCloseButton>
		</div>
	);
}

function TabContent({
	tab, contextMenu }: {
		tab: TabNode<TabData>; contextMenu: OpenContextMenu;
	}) {
	let content;
	let tab_in_question = tab.data.kind
	switch (tab_in_question) {
		case "character":
			return <>
				<CharacterDatabase />
			</>;
		case "chatroom":
			return <div>this a chatroom tab</div>;

		case "database":
			return <div>this the database tab</div>;

		case "dataentry":
			return <div>this a database entry tab</div>;

		case "charactersheet":
			return <div>this character sheet tab</div>;

		case "players":
			return generatePlayerContent(contextMenu);

		case "commands":
			return generateCommandsContent(contextMenu);

		default:
			return <div />;
	}
}

/* 
whoa this will be fun when we get to netowrking wont it be
*/


function CharacterDatabase() {
	const dud_list = [
		{
			"character_name": "gojo",
			"image": './images/example.png',
		},
		{
			"character_name": "goku",
			"image": './images/example1.png',
		}
	]
	return (
		<>
			<div className="charDB tab-content">
				{dud_list.map((character) => (
					<CharacterEntry key={character.character_name} id={character.character_name} char={character}>

					</CharacterEntry>
				))}
			</div>
		</>
	)
}

function CharacterEntry({
	id,
	char
}: {
	id: string,
	char: CharEntryInfo
}) {
	return <li className="unformatted-li" data-character-id={id}>
		<div className="imageAndTextListEntry">
			<img src={char.image}></img>
			<button className="sidebar-button">{char.character_name}</button>
		</div>
	</li>
}


function generatePlayerContent(handleContextMenu: OpenContextMenu) {
	const dud_list = [
		{
			"name": "maya",
			"image": './images/example.png',
			"preffered_color": "purple",
		},
		{
			"name": "maya alter",
			"image": './images/example1.png',
			"preffered_color": "red",
		},
		{
			"name": "nega maya",
			"image": './images/example2.png',
			"preffered_color": "white",
		},
		{
			"name": "giga ultra maya",
			"image": './images/example3.png',
			"preffered_color": "blue",
		},
	]

	return <div className="sidebar-container">
		<ul className="unformatted-ui">
			{dud_list.map((player) => (
				<li key={player.name} className="unformatted-li" style={
					{
						color: player.preffered_color
					}
				}>
					<div className="imageAndTextListEntry"><img src={player.image}></img><button className="sidebar-button">{player.name}</button></div>
				</li>
			))}
		</ul>
	</div>
}

function generateCommandsContent(handleContextMenu: OpenContextMenu) {
	const list_of_options = [
		"Enter Checkbox OFF",
		"Menu Buttons OFF",
		"Compact Characters OFF",
		"Listed Icons OFF",
		"IC/OOC Icons ON",
		"Set Text Color",
		"Open Logs",
		"Open Database",
		"Open Character Database",
		"Narrate",
		"Set Notifications",
		"Set Rooms",
		"Show Rules",
		"Show MOTD",
		"Show World Info",
		"Show Default Profile",
		"Show Charlist Stats",
		"Create Dice"
	];
	return (
		<div className="sidebar-container" >
			<ul className="unformatted-ui">
				{list_of_options.map((option) => (
					<li key={option} className="unformatted-li ">
						<button className="sidebar-button">{option}</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export default App
