let tests = {
	"all": {
		"data": {
			"users": {
				"dastin":
				{
					"name": "Дастин",
					"level": 1
				},
				"lukas":
				{
					"name": "Лукас",
					"level": 2
				}
			}
		}
	},
	"set": {
		"data": {
			"users":
			{
				"dastin":
				{
					"name": "Дастин",
					"level": 1
				},
				"lukas":
				{
					"name": "Лукас",
					"level": 2
				}
			}
		},
		"items": {
			"item1":
			{
				"item": "users.dastin.health",
				"value": 100
			},
			"item2":
			{
				"item": "users.dastin.power",
				"value": 100
			}
		}
	},
	"get": {
		"data": {
			"users": {
				"dastin":
				{
					"name": "Дастин",
					"level": 10
				},
				"lukas":
				{
					"name": "Лукас",
					"level": 20
				}
			}
		},
		"item": "users.dastin.level"
	},
	"delete": {
		"data": {
			"users": {
				"dastin":
				{
					"name": "Дастин",
					"level": 1
				},
				"lukas":
				{
					"name": "Лукас",
					"level": 2
				},
				"mike":
				{
					"name": "Майк",
					"level": 3
				}
			}
		},
		"items": {
			"item1": {
				"item": "users.mike"
			},
			"item2": {
				"item": "users.dastin"
			}
		}
	}
};

let final = {
	"all": {
		"users": {
			"dastin":
			{
				"name": "Дастин",
				"level": 1
			},
			"lukas":
			{
				"name": "Лукас",
				"level": 2
			}
		}
	},
	"set": {
		"users": {
			"dastin":
			{
				"name": "Дастин",
				"level": 1,
				"health": 100,
				"power": 100
			},
			"lukas":
			{
				"name": "Лукас",
				"level": 2
			}
		}
	},
	"get": 10,
	"delete": {
		"users": {
			"lukas":
			{
				"name": "Лукас",
				"level": 2
			}
		}
	}

class DotCollection {

	}