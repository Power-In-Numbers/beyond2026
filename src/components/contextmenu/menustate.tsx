import type { ContextMenuItem } from "./ContextMenu";

export type MenuState = {
	x: number;
	y: number;
	items: ContextMenuItem[];
} | null;