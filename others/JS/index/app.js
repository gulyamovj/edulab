let teams = [
	{
		name: "Team 1",
		players: [
			{
				name: "Player 1",
				inventory: [
					{
						name: "AKM",
						quantity: 1
					},
					{
						name: "Аптечка",
						quantity: 2
					},
				],
			},
			{
				name: "Player 2",
				inventory: [
					{
						name: "M416",
						quantity: 1
					},
					{
						name: "Бинты",
						quantity: 10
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
						name: "AKM",
						quantity: 2
					},
					{
						name: "Энергетик",
						quantity: 5
					},
				],
			},
			{
				name: "Player 4",
				inventory: [
					{
						name: "Kar98k",
						quantity: 1
					},
					{
						name: "Ракетница",
						quantity: 1
					},
				],
			},
		],
	},
]
let result = []; // object

function Game(teams) {
	this.teams = teams;

	this.filterTeamsByItem = function () {
		const total = [];
		let teamTotal = 0;
		this.teams.forEach(team => {

			team.players.forEach(player => {

				teamTotal += player.inventory.reduce((acc, cur) => {
					return acc + cur.quantity;
				}, 0)

			});

			total.push({
				[team.name]: teamTotal
			})

		})

		return total;
	}
}

let pubg = new Game(teams);
result = pubg.filterTeamsByItem();
console.log(result);
