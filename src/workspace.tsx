import type { WorkspaceModel } from "react-resizable-panels";
import type { TabData } from './types/TabData'
import { commandTab, makeChatRoom, makeCharacterDBTab, playersTab , makeOOC} from './types/TabData'
export const initialModel: WorkspaceModel<TabData> = {
	version: 1,
	root: {
		type: "split",
		id: "root",
		orientation: "horizontal",
		children: [
			{
				type: "tabset",
				id: "sidebar",
				minWidth:"20vh",
				maxWidth:"25vh",
				disableDrag:true,
				size: 25,
				tabs: [
					{
						id: "chars",
						title: "Characters",
						data: makeCharacterDBTab(),
						disableClose: true,
						disableDrag: true,
					},
					{
						id: "players",
						title: "Players Online",
						data: playersTab,
						disableClose: true,
						disableDrag: true,
					},
					{
						id: "commands",
						title: "Commands",
						data: commandTab,
						disableClose: true,
						disableDrag: true,
					}
				]
			},
			{
				type: "split",
				id: "main",
				orientation: "vertical",
				
				size: 75,
				children: [

					{
						type: "tabset",
						id: "rooms",
						size: 65,
						tabs: [
							{ 
								id: "counter",
								title: "Generic Room",
								data: makeChatRoom("Generic Room")
							} 
							]
					},
					{
						type: "tabset",
						id: "bottom",
						size: 35,
						minHeight: "35vh",
						maxHeight: "35vh",
						tabs: [
							{ 
								id: "OOC",
								title: "OOC",
								data: makeOOC()
							}
						]
					}
				]
			}
		]
	}
};