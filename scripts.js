let headingOne = document.getElementById("headingOne");
let input = Number(prompt("Enter your single subject number"));

if (isNaN(input) || input < 1 || input > 100) {
  headingOne.innerText = `Please enter a valid number between 1 to 100`;
} else {
  let gpa =
    input >= 80
      ? "A+"
      : input >= 70
        ? "A"
        : input >= 60
          ? "A-"
          : input >= 50
            ? "B"
            : input >= 40
              ? "C"
              : input >= 33
                ? "D"
                : "Fail";
  headingOne.innerText = `You have got: ${gpa} grad with ${input} number.`;
}
