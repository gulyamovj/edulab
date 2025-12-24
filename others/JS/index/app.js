let teams = [
	{
		"name": "Team A",
		"players": [
			{
				"name": "Player 1",
				"damage": 150,
				"frags": 2
			},
			{
				"name": "Player 2",
				"damage": 200,
				"frags": 3
			},
			{
				"name": "Player 3",
				"damage": 100,
				"frags": 1
			}]
	},
	{
		"name": "Team B",
		"players": [
			{
				"name": "Player 4",
				"damage": 120,
				"frags": 1
			},
			{
				"name": "Player 5",
				"damage": 180,
				"frags": 2
			},
			{
				"name": "Player 6",
				"damage": 250,
				"frags": 4
			}]
	}]

let result = []; // object

function Game(teams) {
	this.teams = teams;

	this.calculateTeamStats = function () {
		return this.teams.map(el => {

			const stats = el.players.reduce(
				(acc, player) => {
					acc.totalDamage += player.damage;
					acc.totalfrags += player.frags;
					return acc;
				},
				{ totalDamage: 0, totalfrags: 0 }
			)

			return {
				name: el.name,
				...stats
			};
		});
	}
}

let pubg = new Game(teams);
result = pubg.calculateTeamStats();

console.log(result);