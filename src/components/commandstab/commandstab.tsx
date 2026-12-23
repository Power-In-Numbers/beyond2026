import type { OpenContextMenu } from "../../types/ContextMenu";

export function generateCommandsContent(handleContextMenu: OpenContextMenu) {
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