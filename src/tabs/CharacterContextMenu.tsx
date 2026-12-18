import React, { useState, type PropsWithChildren } from "react";
import styles from './CharacterContext.module.css'
export type ContextMenuProps = {
	id: string;
	items: ContextMenuItem[];
	onItemClicked: (item:ContextMenuItem) => void;
};

export type ContextMenuItem = {
	id: string;
	caption: string;
};




export const ContextMenu = (_props: PropsWithChildren<ContextMenuProps>) => {
	const { items, children, id, onItemClicked } = _props;
	const [isVisible, setVisible] = useState(false);
	const [position, setPosition] = useState<{x: number, y: number}>({
		x:0,
		y:0}
	);

	const contextMenuHandler = (e: React.MouseEvent) => {
	e.preventDefault();
	setVisible(true);
	setPosition({x:e.clientX, y:e.clientY})

	}

	return <>
		<div onContextMenu={contextMenuHandler}>
			{children}
		</div>
		{isVisible && (
			<ul style={{ left: position.x, top: position.y}}
				className={styles.contextMenu}>
				{
					items.map((item: ContextMenuItem) => (
					<li key={item.id}
						onClick={() => {
							setVisible(false);
							onItemClicked(item);}
						}>
							{item.caption}
					</li>
				))
			}
			
			</ul>
			)}
	</>

}