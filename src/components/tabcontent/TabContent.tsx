import type { TabNode } from "react-resizable-panels";
import type { OpenContextMenu } from "../../types/ContextMenu";
import type { TabData } from "../../types/TabData";
import { CharacterDatabase } from "../characterdatabase/characterdatabase";
import { OOCTab } from "../ooctab/OOCTab";
import { generateCommandsContent } from "../commandstab/commandstab";
import { generatePlayerContent } from "../playerstab/playerstab";
import './tabcontent.css'

export function TabContent({
	tab, contextMenu }: {
		tab: TabNode<TabData>; contextMenu: OpenContextMenu;
	}) {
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

		case "OOCTab":
			return <OOCTab handleContextMenu={contextMenu} />;

		default:
			return <div />;
	}
}
