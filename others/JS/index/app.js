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



class DotCollection {
	constructor(data) {
		this._data = data;
	}

	all() {
		return this._data;
	}

	get(item) { }

	set(item, value) { }

	delete(item) { }
}

let collect = new DotCollection(tests);

console.log(collect.all());

