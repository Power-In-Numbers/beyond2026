
export type ContextMenuProps = {
    items: ContextMenuItem[];
    onItemClicked: (item: ContextMenuItem) => void;
    position: { x: number; y: number } | null;
    onClose: () => void;
};

export type ContextMenuItem = {
    id: string;
    caption: string;
};


export type OpenContextMenu = (
	event: React.MouseEvent,
	items: ContextMenuItem[]
) => void;