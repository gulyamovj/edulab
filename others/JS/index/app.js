let teams = [
	{
		name: "Team1",
		players: [
			{
				name: "Player1",
				damage: 3000,
				frags: 5,
				survivalTime: 20
			},
			{
				name: "Player2",
				damage: 2500,
				frags: 3,
				survivalTime: 25
			},
			{
				name: "Player3",
				damage: 2000,
				frags: 2,
				survivalTime: 15
			}
		]
	},
	{
		name: "Team2",
		players: [
			{
				name: "Player4",
				damage: 3500,
				frags: 4,
				survivalTime: 30
			},
			{
				name: "Player5",
				damage: 2800,
				frags: 6,
				survivalTime: 18
			},
			{
				name: "Player6",
				damage: 2100,
				frags: 1,
				survivalTime: 22
			}
		]
	}
]
let result = []; // object

function Game(teams) {
	this.teams = teams;


	this.processTeams = function () {
		let result = [];

		this.teams.forEach(team => {
			let totalDamage = 0;
			let totalfrags = 0;
			let averageSurvivalTime = 0;

			team.players.forEach(item => {
				totalDamage += item.damage;
				totalfrags += item.frags
				averageSurvivalTime += item.survivalTime;
			});

			averageSurvivalTime = Number((averageSurvivalTime / team.players.length).toFixed(2))

			result.push({
				name: team.name,
				players: team.players,
				"totalDamage": totalDamage,
				"totalfrags": totalfrags,
				"averageSurvivalTime": averageSurvivalTime
			})
		})

		result = result.sort((a, b) => {
			return b.totalDamage - a.totalDamage;
		})

		return result;
	}
}

let pubg = new Game(teams);
result = pubg.processTeams();

console.log(result);