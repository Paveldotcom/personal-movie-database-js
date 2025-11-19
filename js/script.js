"use strict";

const personalMovieDB = {
  count: 0,
  movies: {},
  actors: {},
  genres: [],
  privat: false,
  start: function () {
    personalMovieDB.count = +prompt(
      "How many movies have you watched already?",
      ""
    );
    while (
      personalMovieDB.count == "" ||
      personalMovieDB.count == null ||
      isNaN(personalMovieDB.count)
    ) {
      personalMovieDB.count = +prompt(
        "How many movies have you watched already?",
        ""
      );
    }
  },
  rememberMyFilms: function () {
    for (let i = 0; i < 2; i++) {
      const a = prompt("One of the movies you watched?", "").trim();
      const b = prompt("How much would you rate it?", "");

      if (a != null && b != null && a != "" && b != "" && a.length < 50) {
        personalMovieDB.movies[a] = b;
        console.log("done");
      } else {
        console.log("error");
        i--;
      }
    }
  },
  detectPersoneLevel: function () {
    if (personalMovieDB.count < 10) {
      console.log("Only a few films were watched.");
    } else if (personalMovieDB.count > 10 && personalMovieDB.count < 30) {
      console.log("You are a regular viewer.");
    } else if (personalMovieDB.count > 30) {
      console.log("You are a cinephile.");
    } else {
      console.log("Erroe!");
    }
  },
  showMyDB: function (hidden) {
    if (!hidden) {
      console.log(personalMovieDB);
    }
  },
  toggleVisibleMyDB: function () {
    if (personalMovieDB.privat) {
      personalMovieDB = false;
    } else {
      personalMovieDB = true;
    }
  },
  writeYourGenres: function () {
    for (let i = 1; i <= 3; i++) {
      let genre = prompt(`Yuor favorite genre is number ${i} `);
      if (genre === "" || genre === null) {
        console.log("Not Difind");
        i--;
      } else {
        personalMovieDB.genres[i - 1] = genre;
      }
    }
    personalMovieDB.genres.forEach((item, i) => {
      console.log(`Favorite genre ${i + 1} - this ${item}`);
    });
  },
};
