let player = {
	name: "Джейн",
	score: 1000
}

let des = Object.getOwnPropertyDescriptor(player, 'name')

player.name = 'Jack';

console.log(des);