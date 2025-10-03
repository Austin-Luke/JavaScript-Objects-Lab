
console.log(`Austin Berndlmaier's JavaScript Objects Lab`)
console.log(`___________________________________________`)
console.log(``)

const pokemon = require('./data.js');

const game = {
  party: [],
  gyms: [
    { location: "Pewter City", completed: false, difficulty: 1 },
    { location: "Cerulean City", completed: false, difficulty: 2 },
    { location: "Vermilion City", completed: false, difficulty: 3 },
    { location: "Celadon City", completed: false, difficulty: 4 },
    { location: "Fuchsia City", completed: false, difficulty: 5 },
    { location: "Saffron City", completed: false, difficulty: 6 },
    { location: "Cinnabar Island", completed: false, difficulty: 7 },
    { location: "Viridian City", completed: false, difficulty: 8 },
  ],
  items: [
    { name: "potion", quantity: 4 },
    { name: "pokeball", quantity: 8 },
    { name: "rare candy", quantity: 99 },
  ],
}

// console.dir(pokemon, { maxArrayLength: null })
// console.log(game)


/*
Exercise 3
1. Add a new property to the `game` object. Let's call it "difficulty".
2. Choose a value for "difficulty" that you think fits the game. 
Ex: "Easy", "Med" or "Hard". How would you assign it?


Solve Exercise 3 here:
*/

console.log(``)
game.difficulty = "easy"                // ez game


/*
Exercise 4
1. Select a starter Pokémon from the `pokemon` array. 
Remember, a starter Pokémon's `starter` property is true.
2. Add this Pokémon to the `game.party` array. Which array method will you use to add them?


Solve Exercise 4 here:
*/

game.party.push(`Charmander`)           // .push inserts the new pokemon into the party

/*
Exercise 5
1. Choose three more Pokémon from the `pokemon` array and add them to your party.
2. Consider different attributes like 'type' or 'HP' for your selection. 
Which array method will you use to add them?


Solve Exercise 5 here:
*/

game.party.splice(1, 0, `Eevee`, `Rhyhorn`, `Lapras`)     // .splice can add pokemon without removing others


/*
Exercise 6
1. Set the `completed` property to true for gyms with a difficulty below 3.
2. Think about how you'd loop through the `gyms` array to check and update the `completed` property.


Solve Exercise 6 here:
*/

game.gyms.forEach(gym => {          // loops to check each gym in `games` array
    
    if (gym.difficulty < 3) {       // parameter-based if-statement

        gym.completed = true        // change value of `completed` property to true
        
    }
})

/*
Exercise 7
1. Evolve the starter Pokémon you added to your party earlier. 
Each starter Pokémon evolves into a specific one.
2. How would you replace the current starter Pokémon in your party with its evolved form?

Hint: 
  - Pokemon 1: Bulbasaur evolves into Pokemon 2: Ivysaur
  - Pokemon 4: Charmander evolves into Pokemon 5: Charmeleon
  - Pokemon 7: Squirtle evolves into Pokemon 8: Wartortle
  - Pokemon 25: Pikachu evolves into Pokemon 26: Raichu

More Hints: The existing starter Pokemon will be *replaced* 
in your party with the Pokemon it evolved into. 
When working with an array of objects, 
the splice() array method is ideal for replacing one element with another. 


Solve Exercise 7 here:
*/

game.party.splice(0, 1, `Charmeleon`)       // .splice can also replace pokemon


// 
// console.log(game)
//


/*
Exercise 8
1. Print the name of each Pokémon in your party.
2. Consider using a loop or an array method to access each Pokémon's name.

Solve Exercise 8 here:
*/

console.log(`Active Party:`)    
game.party.forEach(partyMember => {       // loop through each member of the party

    console.log(partyMember)              // log the party members to the console

})

/*
Exercise 9
1. Can you print out all the starter Pokémon from the `pokemon` array?
2. Think about how you can identify a starter Pokémon and then log their names.


Solve Exercise 9 here:
*/
console.log(``)
console.log(`All Starter Pokemon:`)
 for(i = 0; pokemon[i].number < pokemon.length; i++ ) {         // for loop identifies and evaluates starter property of pokemon array
  if(pokemon[i].starter == true){                               // if statement evaluates boolean of pokemon.starter @ index "i"
    console.log(pokemon[i].name);                               // logs starter pokemon
  }
}


/*
Exercise 10
Create a method called `catchPokemon` and add it to the `game` object. 
You should not need to edit the original game object directly. 
This method should:
  - Accept an object as a parameter called `pokemonObj`
  - Add the `pokemonObj` to the `game.party` array.
  - not return anything

After writing this method, call it and pass in a Pokemon object 
of your choice from the `pokemon` data to catch it.

Solve Exercise 10 here:
*/
console.log(``)
game.catchPokemon = function(pokemonObj) {        // defining catchPokemon method with pokemonObj parameter
  game.party.push(pokemonObj);                    // pushing the contents of pokemonObj into the "party" array
}

game.catchPokemon(pokemon[95].name);              /* calling the method catchPokemon @ const pokemon index 95 
                                                   &  only taking its name property*/
console.log(game.party);                          // testing to see if pokemonObj was added properly




/*
Exercise 11
1. Copy the `catchPokemon` method that you just wrote above, and paste it below. 
Modify it so that it also decreases the number of pokeballs 
in your inventory each time you catch a Pokémon.
2. How will you find and update the quantity of pokeballs in the `game.items` array?

Tips:
For this exercise, it's okay to have a negative number of pokeballs.
After updating the method, 
call it and pass in a Pokemon object of your choice from the `pokemon` data to catch it.
Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 11 here:
*/


console.log(``)
game.catchPokemon = function(pokemonObj) {        // defining catchPokemon method with pokemonObj parameter
  if (game.items[1].quantity > 0){                // if the quantity of game.items @ index[1] is greater than zero...
    game.items[1].quantity -= 1;                  // reduce that quantity by one and...
    game.party.push(pokemonObj);                  // catch a new a pokemon!
  }
  else{
    console.log("Not enough pokeballs");          // and if you don't have enough pokeballs... sorry!
  }                    
}

game.catchPokemon(pokemon[122].name);             // catching another pokemon and adding it to the party     
console.log(game.party);                          // check which pokemon are now in the party
console.log(game.items[1]);                       // check how many pokeballs you have left


/*
Exercise 12
1. Similar to Exercise 6, now complete gyms with a difficulty below 6. How will you approach this?
 (change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 12 here:
*/


game.gyms.forEach(gym => {          // loops to check each gym in `games` array
    
    if (gym.difficulty < 6) {       // parameter-based if-statement

        gym.completed = true        // change value of `completed` property to true
        
    }
})

// console.log(game)


/*
Exercise 13
1. Create a `gymStatus` method in `game` to tally completed and incomplete gyms.
2. How will you iterate through the `gyms` array and update the tally? 
Remember to log the final tally.

This method should:
  - Not accept any arguments.
  - Initially create a constant `gymTally`, which is an object that has two 
    properties: `completed` and `incomplete`, both of which are initially set to 0.
  - Iterate through the objects in the `game.gyms` array and update the 
    properties on `gymTally` as follows: 
    - `completed` should count how many gyms in the array have a value of `true` 
      for their `completed` property. 
    - `incomplete` should count how many gyms in the array have a value of 
      `false` for their `completed` property.
  - Log the value of `gymTally`.
  - The method should not return anything.

For example, if five gym objects have a value of `true` on their `completed` property 
and three gym objects have a value of `false` on their `completed` property, 
the logged value would be: `{ completed: 5, incomplete: 3 }`.

Solve Exercise 13 here:
*/

game.gymStatus = function() {                               // create the gymStatus method inside 'game'; it does not accept arguments

  const gymTally = {                                        // an internal variable to track completed gyms
     
      completed: 0,                                         // the equivalence of a true boolean
      incomplete: 0                                         // the equivalence of a false boolean
    }
    for (let i = 0; i < game.length; i++) {                 // a for-let loop to iterate through each index of 'game'
      const status = gym.completed[i]                       // a second internal variable to track the completion status of gyms @ index [i]
      if (gym.completed = true) {                           // if the gym is completed...
        gymTally.completed = gymTally.completed + 1         // increase the tally of completed by one
      }
      else if (gym.completed = false) {                     // if the gym is incomplete...
        gymTally.incomplete = gymTally.incomplete + 1       // increase the tally of incomplete by one
      }
      
    }
    console.log(gymTally)                                   // log gymTally to the console to see how many are left to complete
  }
  game.gymStatus()                                          // call the gymStatus method
  


/*
Exercise 14
1. Add a `partyCount` method to `game` that counts the number of Pokémon in your party.

This method should:
  - Not accept any arguments.
  - Count the number of Pokemon in the party.
  - return the found number of Pokemon in the party.

Solve Exercise 14 here:
*/

game.partyCount = function() {

  return game.party.length
  
}
console.log(`There are ${game.partyCount()} pokemon in your party`)

/*
Exercise 15
1. Now, complete gyms with a difficulty below 8. 
Reflect on how this is similar to or different from the previous gym exercises.
(change the value of `complete` in the qualifying objects from false to true).

Solve Exercise 15 here:
*/

game.gyms.forEach(gym => {          // loops to check each gym in `games` array
    
    if (gym.difficulty < 8) {       // parameter-based if-statement

        gym.completed = true        // change value of `completed` property to true
        
    }
})

console.log(game)


/*
Exercise 16
1. Log the entire `game` object to the console. 
Take a moment to review the changes you've made throughout the exercises.


Solve Exercise 16 here:
*/

//console.log(game)



/*
Exercise 17
1. Arrange the Pokémon in `game.party` by their HP. The one with the highest HP should come first.
2. You'll need to use the `.sort()` method. How does the compare function work in sorting numbers?


Solve Exercise 17 here:
*/

game.party.sort((b, a) => b.hp - a.hp)    // the sort method will reorganize the pokemon 
                                          // in the party by health in descending order
console.log(game.party)

/*
Exercise 18
Add a new property to the `game` object called `collection` and initialize its value to an empty array.

Copy the `catchPokemon` method you wrote in Exercise Twelve and paste it below. Modify it so that:
  - Ensure that no more than six Pokemon can be in the party at any time. 
    Excess Pokemon should be placed in the `game.collection` array.
  - It's up to you how to distribute Pokemon in a situation where more than six 
    would be placed into the `game.party` array.

Again, for this exercise, it's okay to have a negative number of pokeballs.

After updating the method, use it by calling it and passing in a 
pokemon object of your choice from the `pokemon` data to catch it.

Also, log the `game.items` array to confirm that the pokeball quantity is being decremented.

Solve Exercise 18 here:
*/

// game.collection = []

// console.log(``)
// game.catchPokemon = function(pokemonObj) {        // defining catchPokemon method with pokemonObj parameter
//   if (game.items[1].quantity > 0                  // if the quantity of game.items @ index[1] is greater than zero...
//       &&
//       game.party.length < 6                       // and the size of the party is less than six
//   ){                                              
//     game.items[1].quantity -= 1                   // reduce that quantity by one and...
//     game.party.push(pokemonObj)                   // catch a new a pokemon!
//   }
//   else if (game.items[1].quantity < 1) {          // if you have no pokeballs left...
//     console.log("Not enough pokeballs")           // inform the player they ran out
//   } 
//   else if (game.party.length > 5) {               // if the size of your party has reached the limit (6)...
//     game.collection.push(pokemonObj)              // just add newly caught pokemon to your collection instead
//   }
// }

// game.catchPokemon(pokemon[117].name)                  // catching another pokemon and adding it to the party     
// console.log(`Active party: ` + game.party)            // check which pokemon are now in the party
// console.log(`In collection: ` + game.collection)      // check which pokemon are idle in your collection
// console.log(game.items[1])                            // check how many pokeballs you have left
// console.log(``)


/*
Exercise 19
Copy the `catchPokemon` method that you just wrote above, and paste it below. 
The time has come to make it so that we cannot catch a Pokemon when we do not have any pokeballs to catch it with. 

Modify the method so that if there are no pokeballs, 
a message will be displayed that there are not enough pokeballs to catch the desired Pokemon.

Also, ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 19 here:
*/

// guess I kinda jumped the gun earlier... well here it is!

game.collection = []

console.log(``)
game.catchPokemon = function(pokemonObj) {        // defining catchPokemon method with pokemonObj parameter
  if (game.items[1].quantity > 0                  // if the quantity of game.items @ index[1] is greater than zero...
      &&
      game.party.length < 6                       // and the size of the party is less than six
  ){                                              
    game.items[1].quantity -= 1                   // reduce that quantity by one and...
    game.party.push(pokemonObj)    }               // catch a new a pokemon!

    if (game.items[1].quantity < 1) {             // if you have no pokeballs left...
    console.log("Not enough pokeballs")           // inform the player they ran out
    return                                        // get out of the loop
  } 
    else if (game.party.length > 5) {             // if the size of your party has reached the limit (6)...
    game.collection.push(pokemonObj)              // just add newly caught pokemon to your collection instead
    game.items[1].quantity -= 1                   // reduce available pokeballs by one
  }
  
  
}

game.catchPokemon(pokemon[141].name)                  // attempt to catch another pokemon 
game.catchPokemon(pokemon[142].name)                  // attempt to catch another pokemon 
game.catchPokemon(pokemon[143].name)                  // attempt to catch another pokemon 
game.catchPokemon(pokemon[144].name)                  // attempt to catch another pokemon 
game.catchPokemon(pokemon[145].name)                  // attempt to catch another pokemon 
game.catchPokemon(pokemon[146].name)                  // attempt to catch another pokemon
game.catchPokemon(pokemon[127].name)                  // attempt to catch another pokemon
game.catchPokemon(pokemon[150].name)                  // attempt to catch another pokemon

console.log(`Active party: ` + game.party)            // check which pokemon are now in the party
console.log(`In collection: ` + game.collection)      // check which pokemon are idle in your collection
console.log(game.items[1])                            // check how many pokeballs you have left
console.log(``)




/*
Exercise 20
Copy the `catchPokemon` method that you just wrote above, and paste it below. 
Modify is so that you can just pass in the name of a Pokemon instead of an entire object, 
and the method will look up the Pokemon from the data set for you.

The string passed in should be allowed to be any case 
(for example, if the string 'PiKacHU' is passed to the function, 
it should match to 'Pikachu' in the data set). 

If there is not a match, then return a string noting that the selected Pokemon does not exist. 
Ensure you do not decrement the pokeball count if an invalid Pokemon name is passed in, 
and also ensure that the Pokemon isn't added to the `game.party` or the `game.collection`.

Solve Exercise 20 here:
*/

/*
Exercise 21
Dynamically construct an object with the existing `pokemon` data sorted by the different pokemon types. 
The object will have this structure:

{
  grass: [
    { number: 1, name: 'Bulbasaur', type: 'grass', hp: 45, starter: true },
    { number: 2, name: 'Ivysaur', type: 'grass', hp: 60, starter: false },
    { number: 3, name: 'Venusaur', type: 'grass', hp: 80, starter: false },
    * more grass type Pokemon objects...
  ],
  fire: [
    { number: 4, name: 'Charmander', type: 'fire', hp: 39, starter: true },
    * more fire type Pokemon objects...
  ],
  water: [
    * water type Pokemon objects...
  ],
  * etc... until there is an array for every Pokemon type!
}

Log the object when it's constructed.

Solve Exercise 21 here:
*/
