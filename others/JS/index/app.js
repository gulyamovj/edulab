let tests = {
	all: {
		data: {
			users: {
				dastin: {
					name: "Дастин",
					level: 1
				},
				lukas: {
					name: "Лукас",
					level: 2
				}
			}
		}
	},

	set: {
		data: {
			users: {
				dastin: {
					name: "Дастин",
					level: 1
				},
				lukas: {
					name: "Лукас",
					level: 2
				}
			}
		},
		items: {
			item1: {
				item: "users.dastin.health",
				value: 100
			},
			item2: {
				item: "users.dastin.power",
				value: 100
			}
		}
	},

	get: {
		data: {
			users: {
				dastin: {
					name: "Дастин",
					level: 10
				},
				lukas: {
					name: "Лукас",
					level: 20
				}
			}
		},
		item: "users.dastin.level"
	},

	delete: {
		data: {
			users: {
				dastin: {
					name: "Дастин",
					level: 1
				},
				lukas: {
					name: "Лукас",
					level: 2
				},
				mike: {
					name: "Майк",
					level: 3
				}
			}
		},
		items: {
			item1: {
				item: "users.mike"
			},
			item2: {
				item: "users.dastin"
			}
		}
	}
}

let out = {
	"all": {
		"users": {
			"dastin": {
				"name": "Дастин",
				"level": 1
			},
			"lukas": {
				"name": "Лукас",
				"level": 2
			}
		}
	},
	"set": {
		"users": {
			"dastin": {
				"name": "Дастин",
				"level": 1,
				"health": 100,
				"power": 100
			},
			"lukas": {
				"name": "Лукас",
				"level": 2
			}
		}
	},
	"get": 10,
	"delete": {
		"users": {
			"lukas": {
				"name": "Лукас",
				"level": 2
			}
		}
	}
}

class DotCollection {

	constructor(data) {
		this._data = data;
	}

	all() {
		return this._data;
	}

	get(item) {
		let path = item.split('.');
		let current = this._data.get.data;

		for (let key of path) {
			current = current[key];
		}

		return current
	}

	set(item, value) {
		let path = item.split('.');
		let current = this._data.set.data;

		for (let key of current) {
			console.log(key);
		}

	}

	delete(item) { }
}

let collect = new DotCollection(tests);

collect.get("users.dastin.level");
collect.set("users.dastin.level", 1);
// console.log(collect.all());

