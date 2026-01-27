let teams = [
	{
		name: "Team A",
		players: [
			{
				name: "Player 1",
				damage: 1500,
				frags: 8,
				healing: 200,
				revives: 2
			},
			{
				name: "Player 2",
				damage: 1200,
				frags: 5,
				healing: 150,
				revives: 1
			},
			{
				name: "Player 3",
				damage: 1800,
				frags: 6,
				healing: 100,
				revives: 3
			}
		]
	},
	{
		name: "Team B",
		players: [
			{
				name: "Player 4",
				damage: 1000,
				frags: 4,
				healing: 300,
				revives: 2
			},
			{
				name: "Player 5",
				damage: 2000,
				frags: 7,
				healing: 250,
				revives: 1
			}
		]
	}
]
let result = []; // object

function Game(teams) {
	this.teams = teams;
	let playerWithMaxHealing;
	let teamWithMaxStats;

	this.findPlayerWithMaxHealing = function () {
		let maxHealing = 0;
		let byTeam = []
		this.teams.forEach(team => {
			for (let max of team.players) {
				if (maxHealing < max.healing) {
					maxHealing = max.healing;
				}
			}
			byTeam.push(maxHealing);
		})

		byTeam.sort((a, b) => b - a)

		this.teams.forEach(team => {
			for (let max of team.players) {
				if (byTeam[0] === max.healing) {
					playerWithMaxHealing = max;
				}
			}
		})
	}

	this.findTeamWithMaxStats = function () {
		let maxDamage = 0;
		let maxFrags = 0;
		let maxRevives = 0;
		let teamResults = [];
		let maxTeam = []

		this.teams.forEach(team => {
			team.players.forEach(player => {
				// console.log(team.name, player);
				maxDamage += player.damage;
				maxFrags += player.frags;
				maxRevives += player.revives;
			})

			teamResults.push({
				team: team.name,
				maxDamage,
				maxFrags,
				maxRevives
			})
		});
	}

	this.calculateTeamEfficiency = function () {

	}

	this.calculateTeamStats = function () {

	}

	// Общий метод для объединения результатов
	this.calculateStats = function () {
		this.findPlayerWithMaxHealing()
		this.findTeamWithMaxStats()
	}
}

let pubg = new Game(teams);
result = pubg.calculateStats();