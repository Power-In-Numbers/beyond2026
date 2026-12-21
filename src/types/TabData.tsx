import type { TabsetNode } from "react-resizable-panels";
import { ContextMenu, type ContextMenuItem } from "../components/contextmenu/ContextMenu";
import type { ReactElement } from "react";
const itemClickHandler = (item:ContextMenuItem) => {
		alert(item.caption);
	};

export type TabSetData = {
	data?: ReactElement;
}


export type TabData = { 
	kind: "commands" | "chatroom" | "database" | "character" | "charactersheet" | "players" | "dataentry" | "OOCTab";
	orientation: "vertical" | "horizontal"
	title?: string;
	icon?: string;
};

export const commandTab: TabData = {
	orientation: "vertical",
	kind: "commands",
	title: "commands",
	icon: "command_button"
};

export function makeChatRoom(chatRoomName: string) {
	var chatRoom: TabData = {
		orientation: "horizontal",
		kind: "chatroom",
		title: chatRoomName,
		icon: ""
	}
	return chatRoom
}

export function makeOOC(): TabData {
	return { 
		orientation: "horizontal",
		kind: "OOCTab",
		title: "OOC",
		icon: "",
	}
}

export function makeCharacterDBTab(): TabData {
	var charDB: TabData = {
		orientation: "vertical",
		kind: "character",
		title: "Characters",
		icon: ""
	}
	return charDB
}


export const playersTab: TabData = {
	orientation: "vertical",
	kind: "players",
	title: "Players Online",
	icon: "pl"
};
