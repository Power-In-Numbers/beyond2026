import { Group, Panel, Separator } from "react-resizable-panels";
import type { OpenContextMenu } from "../../types/ContextMenu";
import raw from '../src/testing/foo.txt?raw';
export function OOCTab(
	handleContextMenu
 : {
	handleContextMenu: OpenContextMenu
}) {
	return (
		<div className="panel-root">
			<Group
				orientation="horizontal"
				className="panel-group"
			>
				<Panel defaultSize="75%" minSize="25%">
					<div className="ooc-panel">
						<div className="ooc-logs">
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

				<Separator className="panel-separator" />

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
		</div>
	);
	
}