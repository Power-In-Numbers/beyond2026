import { CharacterEntry } from "../characterentry/characterentry";



export function CharacterDatabase() {
	const dud_list = [
		{
			"character_name": "gojo",
			"image": './images/example.png',
		},
		{
			"character_name": "goku",
			"image": './images/example1.png',
		}
	]
	return (
		<>
			<div className="charDB tab-content">
				{dud_list.map((character) => (
					<CharacterEntry key={character.character_name} id={character.character_name} char={character}>

					</CharacterEntry>
				))}
			</div>
		</>
	)
}
