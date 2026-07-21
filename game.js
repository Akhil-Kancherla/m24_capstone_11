// Lesson 11 - Exercise 1
function updatePet() {
  var petType = $("select#pet-type").val();
  $("#pet").attr("src", `images/${petType}-sitting.png`);
  
  // Lesson 11 - Bonus
  makeSound(petType);
  
  // Lesson 11 - Exercise 4
  return petType;
}
 // Lesson 11 - Exercise 4
function feedPet() {
  var petType = updatePet();
  $("#pet").attr("src", `images/${petType}-eating.png`);
}

// Lesson 11 - Bonus
function makeSound(petType) {
  var bark = new Audio("audio/bark.wav");
  var meow = new Audio("audio/meow.wav");
  
  if (petType == "dog") {
      bark.play()
  } else {
      meow.play()
  }
}

// Lesson 11 - HW1
function changeBackground() {
  var background = $("select#background").val();
  $("#game").css("background-image", `url('images/${background}.jpg')`);
}

// Lesson 11 - HW2
function walkPet() {
  function resetPet() {
    $("#pet").css("left", "-500px")
    $("#pet").animate({"left": "50%"});
  }
  var petType = updatePet();
  $("#pet").attr("src", `images/${petType}-standing.png`);
  $("#pet").animate({"left": "800px"});
  setTimeout(resetPet, 2000);
}


// Lesson 11 - Exercise 1
$("#pet-type").click(updatePet);
// Lesson 11 - Exercise 4
$("#feed").click(feedPet);
// Lesson 11 - HW1
$("#background").click(changeBackground);
// Lesson 11 - HW2
$("#walk").click(walkPet);