import type { CharEntryInfo } from "../../types/CharEntryInfo";


export function CharacterEntry({
	id,
	char
}: {
	id: string,
	char: CharEntryInfo
}) {
	return <li className="unformatted-li" data-character-id={id}>
		<div className="imageAndTextListEntry">
			<img src={char.image}></img>
			<button className="sidebar-button">{char.character_name}</button>
		</div>
	</li>
}
