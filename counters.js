// Tiny Touch: streak and exercise counters, shared by every page and game.
// Saved in localStorage under "tinyTouchUser":
//   exercises (total finished), streak (days in a row), lastExerciseDate ("YYYY-MM-DD")

// today's date as text; todayKey(-1) is yesterday
function todayKey(daysAgo = 0) {
  let d = new Date();
  d.setDate(d.getDate() + daysAgo);
  return d.getFullYear() + "-" +
         String(d.getMonth() + 1).padStart(2, "0") + "-" +
         String(d.getDate()).padStart(2, "0");
}

// Updates a user object for one finished exercise (the caller saves it).
function countExercise(u) {
  u.exercises = (u.exercises || 0) + 1;
  let today = todayKey(0);
  if (u.lastExerciseDate !== today) {
    // first exercise today: extend the streak if they also exercised yesterday, otherwise start over at 1
    u.streak = (u.lastExerciseDate === todayKey(-1)) ? (u.streak || 0) + 1 : 1;
    u.lastExerciseDate = today;
  }
}

// For pages that do not keep their own user object (Drag Shapes, Clean the Teeth):
// loads the saved user, counts one exercise, and saves it again.
function recordExercise() {
  try {
    let u = JSON.parse(localStorage.getItem("tinyTouchUser")) || {};
    countExercise(u);
    localStorage.setItem("tinyTouchUser", JSON.stringify(u));
  } catch (e) {}
}

// The streak to show on Home: it is only still alive if the last exercise was today or yesterday.
function currentStreak(u) {
  if (u.lastExerciseDate === todayKey(0) || u.lastExerciseDate === todayKey(-1)) {
    return u.streak || 0;
  }
  return 0;
}
