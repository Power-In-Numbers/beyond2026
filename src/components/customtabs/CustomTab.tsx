import { TabCloseButton, useParentGroup, useParentTabset, type TabNode, type TabRenderProps } from "react-resizable-panels";
import type { TabData } from "../../types/TabData";
import type { OpenContextMenu } from "../../types/ContextMenu";
import "./CustomTab.css";


export function CustomTab({
	tab,
	props,
	handleContext
}: {
	tab: TabNode<TabData>;
	props: TabRenderProps;
	handleContext: OpenContextMenu;
}) {
	let par = useParentTabset()
	let isOOC: boolean = tab["id"] === "OOC"
	if(isOOC) {
		console.log("yup")
	}
	return (
		<div
			{...props}
			className={`custom-tab ${tab.data.orientation ?? ""}`}
			style={{ ...props.style }}
		>
			<span>{tab.title}</span>
			{isOOC ? <></> : <TabCloseButton className="tab-close">
				x
			</TabCloseButton>}
			
		</div>
	);
}