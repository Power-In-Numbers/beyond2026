
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import styles from "./CharacterContext.module.css";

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

export const ContextMenu = ({
    items,
    onItemClicked,
    position,
    onClose
}: ContextMenuProps) => {

    useEffect(() => {
        if (!position) return;

        const close = () => onClose();
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.addEventListener("click", close);
        document.addEventListener("keydown", handleKey);

        return () => {
            document.removeEventListener("click", close);
            document.removeEventListener("keydown", handleKey);
        };
    }, [position, onClose]);

    if (!position) return null;

    return createPortal(
        <ul
            className={styles.contextMenu}
            style={{
                position: "fixed",
                left: position.x,
                top: position.y
            }}
        >
            {items.map(item => (
                <li
                    key={item.id}
                    onClick={() => {
                        onItemClicked(item);
                        onClose();
                    }}
                >
                    {item.caption}
                </li>
            ))}
        </ul>,
        document.body
    );
};
