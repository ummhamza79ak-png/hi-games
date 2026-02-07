let min = 1;
let max = 100;
let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
let attempts = 0;
let guess;
let won = false;

alert("Welcome to Guess the Number! (v0.1)\nI'm thinking of a number between 1 and 100.");

while (!won) {
    guess = prompt(`Enter your guess (attempts: ${attempts}):`);
    
    // Handle cancel button
    if (guess === null) {
        alert("Game exited.");
        break;
    }
    
    guess = parseInt(guess);
    attempts++;

    if (isNaN(guess)) {
        alert("Please enter a valid number.");
    } else if (guess < randomNumber) {
        alert("Too low! Try again.");
    } else if (guess > randomNumber) {
        alert("Too high! Try again.");
    } else {
        alert(`CONGRATS! You guessed the number ${randomNumber} in ${attempts} attempts!`);
        won = true;
    }
}