const movies = [
  {
    id: 1,
    title: "Inception",
    releaseDate: "2010-07-16",
    director: "Christopher Nolan",
    genres: ["sci-fi", "thriller", "action"],
    hasSequel: false,
    runtime: 148,
    boxOffice: {
      worldwide: "$829.9M",
      domestic: "$292.6M",
      international: "$536.3M",
    },
    ratings: {
      imdb: {
        rating: 8.8,
        votes: 2200000,
      },
      rottenTomatoes: {
        rating: 87,
        reviewsCount: 350,
      },
    },
  },
  {
    id: 2,
    title: "The Matrix",
    releaseDate: "1999-03-31",
    director: "The Wachowskis",
    genres: ["sci-fi", "action", "adventure"],
    hasSequel: true,
    runtime: 136,
    boxOffice: {
      worldwide: "$463.5M",
      domestic: "$171.5M",
      international: "$292M",
    },
    ratings: {
      imdb: {
        rating: 8.7,
        votes: 1800000,
      },
      rottenTomatoes: {
        rating: 88,
        reviewsCount: 300,
      },
    },
  },
  {
    id: 3,
    title: "The Godfather",
    releaseDate: "1972-03-24",
    director: "Francis Ford Coppola",
    genres: ["crime", "drama"],
    hasSequel: true,
    runtime: 175,
    boxOffice: {
      worldwide: "$250M",
      domestic: "$136M",
      international: "$114M",
    },
    ratings: {
      imdb: {
        rating: 9.2,
        votes: 1600000,
      },
      // rottenTomatoes: {
      //   rating: 98,
      //   reviewsCount: 150,
      // },
    },
  },
  {
    id: 4,
    title: "Pulp Fiction",
    releaseDate: "1994-10-14",
    director: "Quentin Tarantino",
    genres: ["crime", "drama", "thriller"],
    hasSequel: false,
    runtime: 154,
    boxOffice: {
      worldwide: "$213.9M",
      domestic: "$107.9M",
      international: "$106M",
    },
    ratings: {
      imdb: {
        rating: 8.9,
        votes: 1900000,
      },
      rottenTomatoes: {
        rating: 92,
        reviewsCount: 250,
      },
    },
  },
  {
    id: 5,
    title: "The Dark Knight",
    releaseDate: "2008-07-18",
    director: "Christopher Nolan",
    genres: ["action", "crime", "drama"],
    hasSequel: true,
    runtime: 152,
    boxOffice: {
      worldwide: "$1.005B",
      domestic: "$535M",
      international: "$469.7M",
    },
    ratings: {
      imdb: {
        rating: 9.0,
        votes: 2500000,
      },
      rottenTomatoes: {
        rating: 94,
        reviewsCount: 330,
      },
    },
  },
];


//////////////// LESSON #6
// const a = 3;
// const b = 3;

// // Function declatation
// function calcDecl() {
//   return a + b;
// }

// // Function expression. Такая функция не всплывает, нельзя вызвать до создания, будет ошибка.
// const calcExp = function () {
//   return a + b;
// }

// // Anonymous funciton (function(){})();
// console.log(
//   (function () {
//     return a + b;
//   })()
// );

// // Arrow function
// const arrowFunction = () => a + b;
// console.log(arrowFunction());

//////////// LESSON #7
// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// console.log(getFilm(2));

// //////////// LESSON #8 - Desctructing Objects and Array
// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// const film = getFilm(2);

// console.log(film);

// // const title = film.title;
// // const releaseData = film.releaseDate;
// // const director = film.director;

// const { title: filmName, releaseDate, director } = film;
// console.log(filmName, releaseDate, director);

// const [sciFi, action, adventure] = film.genres;
// console.log(sciFi, action, adventure);

//////////// LESSON #9 - Rest & Spread

// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// const film = getFilm(2);

// // Rest
// const [firstOne, ...others] = film.genres;
// // console.log(others);

// // Spread
// movies[1].genres = [...film.genres, "humor", "Jasur"];
// // console.log(film.genres);

// // Object changing
// movies[1] = { ...film, newKey: "Hello I'm New key", runtime: 10 }
// console.log(movies[1]);

// const jasur = 'jasur';
// const newJasur = [...jasur]

// console.log({ ...newJasur });

//////////// LESSON #10 - Template Literals
// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// const film = getFilm(2);

// const { title: filmName, releaseDate, director } = film;

// const [firstOne, ...others] = film.genres;
// movies[1].genres = [...film.genres, "humor"];
// movies[1] = { ...film, newKey: "Hello I'm New key", runtime: 10 }

// console.log(`The cinema name: ${filmName}, director: ${director}, released date: ${releaseDate}, `);

//////////// LESSON #11 - If Else, The ternary oprtator
// const age = 15;
// let canVote;

// if (age >= 18) {
//   canVote = 'You can vote'
// } else {
//   canVote = 'You are too young to vote!'
// }

// console.log(canVote);

// const canVote2 = age >= 18 ? 'You can vote' : 'You are too young to vote!';
// console.log(canVote2);

//////////// LESSON #12 - Logical operators

// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// const film = getFilm(2);

// && and

// const result = film.ratings.imdb.rating >= 8 && "Very nice 👍"; ЭТО КОРОТКОЕ ЗАМЫКАЕНИЕ

// || or

// const result = film.ratings.imdb.rating >= 8 || "Very nice 👍";

// console.log(result);

// ??

// const userAge = 0;
// const defaulAge = 18;

// const age = userAge ?? defaulAge;

// console.log(age);

// //////////// LESSON #13 - Optional chaining
// function getFilm(id) {
//   return movies.find(item => item.id === id);
// }

// const film = getFilm(3);

// function getRaitingVotes() {
//   const ibmRating = film.ratings.imdb.votes;
//   const rottenTomatoesRaiting = film.ratings.rottenTomatoes?.reviewsCount ?? 0;

//   return ibmRating + rottenTomatoesRaiting;
// }

// console.log(getRaitingVotes());

//////////// LESSON #14 - Map method

// const titles = movies.map(item => item.title)

// console.log(titles);

// //////////// LESSON #15 - filter method

// const longMovies = movies.filter(item => item.runtime > 150);
// console.log(longMovies.map(item => item.title));

//////////// LESSON #16 Reduce method

// const totalTime = movies.reduce((acc, film) => acc + film.runtime, 0);
// console.log(totalTime);

//////////// LESSON #17 Sort method
// const arr = [1, 5, 8, 4, 2, 4, 9, 12, 0];
// const sortedArr = arr.slice().sort((a, b) => b - a);

// console.log(sortedArr);
// console.log(arr);


// const arr1 = ["d", "e", "b", "t", "r", "x", "s", "a", "g", "u"];
// const sortedArr1 = [...arr1].sort();
// console.log(sortedArr1); // (10) ['a', 'b', 'd', 'e', 'g', 'r', 's', 't', 'u', 'x']


// ////////////////


// //Сортировка по числам в объекте


// const arr2 = [
//   { name: "Dima", age: 30 },
//   { name: "Ivan", age: 22 },
//   { name: "Misha", age: 25 },
//   { name: "Anton", age: 37 },
// ];


// const sortedArr2 = [...arr2].sort((a, b) => a.age - b.age);
// console.log(sortedArr2);


// /////////////////


// //Сортировка по алфавиту в объекте


// const arr3 = [
//   { name: "Dima", age: 30 },
//   { name: "Ivan", age: 22 },
//   { name: "Misha", age: 25 },
//   { name: "Anton", age: 37 },
// ];


// const sortedArr3 = [...arr3].sort((a, b) => a.name.localeCompare(b.name));
// console.log(sortedArr3);

//////////// LESSON #18 Асинхронность, Promises

// fetch('https://meowfacts.herokuapp.com/')
//   .then((response) => {
//     if (!response.ok) {
//       throw new Error('Response error message');
//     }
//     console.log(response)
//     return response.json()
//   })
//   .then((data) => console.log(data))
//   .catch(err => alert('Page 404'));

// console.log('Hello');

//////////// LESSON #19 Асинхронность в JS Async / Await

const api = 'b09ce8a2';
async function getFilm() {
  const response = await fetch(`http://img.omdbapi.com/?apikey=[${api}]&`);
  const data = await response.json();

  console.log(data);
}

getFilm()