let teams = [
	{
		name: "Team 1",
		players: [
			{
				name: "Player 1",
				inventory: [
					{
						name: "Аптечка",
						rarity: 2
					},
					{
						name: "Бинт",
						rarity: 3
					},
					{
						name: "Энергетик",
						rarity: 4
					},
				],
			},
			{
				name: "Player 2",
				inventory: [
					{
						name: "Бинт",
						rarity: 3
					},
					{
						name: "Аптечка",
						rarity: 2
					},
				],
			},
		],
	},
	{
		name: "Team 2",
		players: [
			{
				name: "Player 3",
				inventory: [
					{
						name: "Аптечка",
						rarity: 2
					},
					{
						name: "Энергетик",
						rarity: 4
					},
				],
			},
			{
				name: "Player 4",
				inventory: [
					{
						name: "Большая аптечка",
						rarity: 1
					},
					{
						name: "Бинокль",
						rarity: 5
					},
				],
			},
		],
	},
]
let result = []; // object

function Game(teams) {
	this.teams = teams;

	this.findRareItems = function () {
		let result = [];
		this.teams.forEach(team => {
			team.players.forEach(player => {
				player.inventory.forEach(inventory => {
					console.log(inventory.rarity);
					let res = 0;
					if (res < inventory.rarity || res == 0) {
						res = inventory.rarity;
					}
				})
			});

			return result;
		})
	}
}

let pubg = new Game(teams);
result = pubg.findRareItems();