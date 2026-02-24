// First JS program

// Variable Declaration
const first_variables = 1;

let second_variables = 'two';

var thirt_variables = 3;

let sum;


// Log Variable
console.log(first_variables);

console.log(second_variables);

console.log(thirt_variables);

// Assignment
sum = first_variables + thirt_variables;
// Decision
if (sum == 4) { sum = 'four' };
// Log sum
console.log(sum);

// Take title first card
const title_first_card = document.getElementById('title_first_card');
// Log title_first_card
console.log(title_first_card);
// innerHTML on HYML TAG
const title_number = 'first';
title_first_card.innerHTML = `My ${title_number} Title`;