// let [arrivalTimes, departureTimes] = [
// 	["09:00", "10:20", "12:00", "11:00", "11:20", "11:30"],
// 	["10:07", "11:35", "17:00", "11:30", "12:30", "18:15"]
// ];

// let result = 0;

// let events = [];

// for (let time of arrivalTimes) {

// 	let [hours, minutes] = time.split(":");
// 	let totalMinutes = Number(hours) * 60 + Number(minutes);

// 	events.push({
// 		time: totalMinutes,
// 		type: 1
// 	});

// }

// for (let time of departureTimes) {

// 	let [hours, minutes] = time.split(":");
// 	let totalMinutes = Number(hours) * 60 + Number(minutes);

// 	events.push({
// 		time: totalMinutes,
// 		type: -1
// 	});

// }

// events.sort((a, b) => {

// 	if (a.time === b.time) {
// 		return b.type - a.type;
// 	}

// 	return a.time - b.time;

// })

// let current = 0;

// for (let event of events) {

// 	current += event.type

// 	if (current > result) {
// 		result = current;
// 	}

// }


// console.log(result);


let data = ["9:30 AM", "2:45 PM", "11:15 AM", "8:00 AM", "6:20 PM"]
let result = [];
let tmp = [];

for (let time of data) {

	let [hour, type] = time.split(" ");
	let [hours, minutes] = hour.split(":")

	tmp.push({
		hour: hours,
		minutes: minutes,
		type: type
	});
}

for (let time of tmp) {
	if (time.type === "PM") {

	}
}

// console.log(tmp);