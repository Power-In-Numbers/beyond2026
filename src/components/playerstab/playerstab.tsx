import type { OpenContextMenu } from "../../types/ContextMenu";

export function generatePlayerContent(handleContextMenu: OpenContextMenu) {
	const dud_list = [
		{
			"name": "maya",
			"image": './images/example.png',
			"preffered_color": "purple",
		},
		{
			"name": "maya alter",
			"image": './images/example1.png',
			"preffered_color": "red",
		},
		{
			"name": "nega maya",
			"image": './images/example2.png',
			"preffered_color": "white",
		},
		{
			"name": "giga ultra maya",
			"image": './images/example3.png',
			"preffered_color": "blue",
		},
	]

	return <div className="sidebar-container">
		<ul className="unformatted-ui">
			{dud_list.map((player) => (
				<li key={player.name} className="unformatted-li" style={
					{
						color: player.preffered_color
					}
				}>
					<div className="imageAndTextListEntry"><img src={player.image}></img><button className="sidebar-button">{player.name}</button></div>
				</li>
			))}
		</ul>
	</div>
}