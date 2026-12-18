import React, { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { TabNode, TabRenderProps, WorkspaceModel } from "react-resizable-panels";
import { Separator, Workspace, TabCloseButton, useParentWorkspace, useWorkspaceRef, useParentTabState, useParentTab } from "react-resizable-panels"
import type { TabData } from './tabs/TabData.tsx'
import './App.css'
import { initialModel } from './workspace.tsx'
import type { ContextMenuItem, ContextMenuProps } from './tabs/CharacterContextMenu.tsx'
import { ContextMenu } from './tabs/CharacterContextMenu.tsx'

function App() {
	const itemClickHandler = (item: ContextMenuItem) => {
		alert(item.caption);
	};

	function openTabsetMenu(s: string, e: React.MouseEvent<HTMLDivElement>) {
		return <>
			<ContextMenu
				id="character-context-menu"
				onItemClicked={itemClickHandler}
				items={[
					{
						id: 'make-new-char',
						caption: 'make entry'
					},
					{
						id: 'make-new-char',
						caption: 'make group'
					},
				]}
			> </ContextMenu>
		</>
	}

	function onContextMenu(event: React.MouseEvent<HTMLDivElement>) {
		const header = (event.target as Element).closest("[data-tabset-header]");
		const tabset = (event.target as Element).closest("[data-tabset-id]");

		console.log(((event.target as Element).parentNode as Element)?.closest("[data-tabset-id]"))
		if (tabset && tabset.closest("[data-workspace]") === event.currentTarget) {
			event.preventDefault();
			openTabsetMenu(tabset.getAttribute("data-tabset-id")!, event);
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
					onContextMenu={onContextMenu}
					defaultModel={initialModel}
					tabPlacement="top"
					renderSeparator={(orientation) => (
						<Separator className={`separator separator-${orientation}`} />
					)}
					renderTab={(tab, props) => (
						<CustomTab tab={tab} props={props} />
					)}
					renderTabContent={(tab) => (
						<div key={tab.id} className="tab-content" onContextMenu={onContextMenu}>
							{TabContent(tab.data.kind, itemClickHandler)}
						</div>
					)}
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


function CustomTab({
	tab, props
}: {
	tab: TabNode<TabData>;
	props: TabRenderProps;
}) {
	const parentTab = useParentTab();
	const tabsetId = parentTab?.getTabsetId() ?? null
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

function TabContent(tab_in_question: string, clickHandler: (item: ContextMenuItem) => void) {
	let content;
	console.log(tab_in_question)
	switch (tab_in_question) {
		case "character":
			content = generateCharacterDBContent(clickHandler);
			break;
		case "chatroom":
			content = <div>this a chatroom tab</div>;
			break;
		case "database":
			content = <div>this the database tab</div>;
			break;
		case "dataentry":
			content = <div>this a database entry tab</div>;
			break;
		case "charactersheet":
			content = <div>this character sheet tab</div>;
			break;
		case "players":
			content = generatePlayerContent();
			break;
		case "commands":
			content = generateCommandsContent();
			break;
		default:
			content = <div />;
	}
	return <div className="tab-content">{content}</div>;
}

/* 
whoa this will be fun when we get to netowrking wont it be
*/
function generateCharacterDBContent(clickHandler: (item: ContextMenuItem) => void) {
	const dud_list = [
		{
			"character_name": "gojo",
			"image": './images/example.png',
		}
	]

	const p = useParentTab()?.getTabsetId()

	return <div className="sidebar-container">

		<ul className="unformatted-ui">
			{dud_list.map((character) => (
				<li key={character.character_name} className="unformatted-li" style={
					{

					}
				}><div className="imageAndTextListEntry">
						<img src={character.image}></img>
						<button className="sidebar-button">{character.character_name}</button>
					</div>
				</li>

			))}
		</ul>
	</div>

}


function generatePlayerContent() {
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

function generateCommandsContent() {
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
