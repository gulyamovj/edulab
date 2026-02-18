let tests = {
	"all": {
		"data": {}
	},
	"insert": {
		"data": {},
		"input": { "key": "score", "data": 1000 }
	},
	"get": {
		"data": { "score": 1000 },
		"input": { "key": "score" }
	},
	"update": {
		"data": { "score": 1000 },
		"input": { "key": "score", "value": 2000 }
	},
	"delete": {
		"data": { "level": 1, "scores": [100, 200, 300] },
		"input": { "key": "level" }
	},
	"getAllKeys": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Джейн" }
	},
	"clear": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Лукас" }
	},
	"has": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Лукас" },
		"input": { "key": "level" }
	},
	"size": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Лукас" }
	},
	"isEmpty": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Лукас" }
	},
	"getKeysByValue": {
		"data": { "level": 1, "scores": [100, 200, 300], "name": "Лукас" },
		"input": { "value": 1 }
	}
}

let output = {
	"all": {},
	"insert": { "score": 1000 },
	"get": 1000,
	"update": { "score": 2000 },
	"delete": { "scores": [100, 200, 300] },
	"getAllKeys": ["level", "scores", "name"],
	"clear": {},
	"has": true,
	"size": 3,
	"isEmpty": false,
	"getKeysByValue": ["level"]
}


class MemoryStorage {
	constructor(data) {
		this._data = data;
	}

	all() {
		return this._data;
	}

	insert(key, data) {
		if (!(key in this._data.insert.data)) {
			this._data.insert.data[key] = data;
		}

		return this;
	}

	get(key) {
		return this._data.get.data[key];
	}

	update(key, data) {
		if (key in this._data.update.data) {
			this._data.update.data[key] = data;
		}

		return this;
	}

	delete(key) {
		if (key in this._data.delete.data) {
			delete this._data.delete.data[key];
		}

		return this;
	}

	getAllKeys() {
		let current = this._data.getAllKeys.data;
		return Object.keys(current);
	}

	getAllValues() {
		let current = this._data.getAllValues.data;
		return Object.values(current);
	}

	clear() {
		this._data.clear.data = {};
	}

	has(key) {
		return this._data.has.data.hasOwnProperty(key)
	}

	size() {
		let current = this._data.size.data;
		return Object.keys(current).length;
	}

	isEmpty() {
		let current = this._data.isEmpty.data;
		return Object.keys(current).length === 0;
	}

	getKeysByValue(value) {
		let current = this._data.getKeysByValue.data;
		let result = [];

		for (const [key, val] of Object.entries(current)) {
			if (val === value) {
				result.push(key)
			}
		}

		return result;
	}
}

let stg = new MemoryStorage(tests)
console.log(stg.getKeysByValue(1));

