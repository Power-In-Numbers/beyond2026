import { Group, Panel, Separator } from "react-resizable-panels";
import type { OpenContextMenu } from "../../types/ContextMenu";
import raw from '../../testing/foo.txt?raw';
import './ooctab.css'
export function OOCTab(
	handleContextMenu
 : {
	handleContextMenu: OpenContextMenu
}) {
	return (
		<Group orientation="horizontal">
			<Panel />

			<Separator />

			<Panel />
		</Group>
	);
	
}



/* 		
			<Group
				orientation="horizontal" className="fih">
				<Panel defaultSize="75%" minSize="25%" style={{ overflow: "hidden" }}>
					<div className="ooc-panel" style={{ overflow: "auto" }}>
						<div className="ooc-logs" style={{ overflow: "auto" }}>
							{raw}
						</div>

						<div className="ooc-input-container">
							<input
								type="text"
								placeholder="OOC message"
							/>
							<button>Submit</button>
						</div>
					</div>
				</Panel>

				<Separator/>

				<Panel defaultSize="25%" minSize="15%">
					<div className="message-panel">
						<textarea
							className="message-input"
							placeholder="IC MESSAGE HERE"
						/>

						<button>Submit</button>
					</div>
				</Panel>
			</Group>
*/