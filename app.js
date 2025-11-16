
  
// // var player1Name = prompt(`What is your Name`);
// // var player2Name = prompt(`What is your Name`);

// // document.querySelector('#player1').textContent = player1Name;
// // document.querySelector('#player2').textContent = player2Name;

// // var winnerScore = 15;

// // var player1Turn = true

// // var player1Area =  document.querySelector("#player1")
// // var player2Area =  document.querySelector("#player2")


// // const diceImage = document.querySelector('img');

// // const player1CurrentScoreUI= document.querySelector('#player1CurrentScoreUI')
// // const player2CurrentScoreUI= document.querySelector('#player2CurrentScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// // const player1TotalScoreUI= document.querySelector('#player1TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// // const player2TotalScoreUI= document.querySelector('#player2TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai

// // let currentScore = 0;
// // let totalplayerScore1 = 0;
// // let totalplayerScore2 = 0;

// //   function rollDiceHandler(){
// //    const randomNumber = Math.ceil(Math.random()* 6);
// //    console.log( randomNumber ,"==>randomNumber");
// //  diceImage.src =`./assets/${randomNumber}.png`;

// // if(randomNumber == 1){
// //     currentScore = 0;
    
    
// //     if(player1Turn){
// // player1CurrentScoreUI.textContent =
// // currentScore;
// // player1Turn = false;
// // }else{
// // player2CurrentScoreUI.textContent =
// // currentScore;
// // player1Turn = true;
// //     }

// // player1Area.classList.toggle("active");
// // player2Area.classList.toggle("active");
// // return;
// // }

// // currentScore+= randomNumber;
// //  if(player1Turn){
// //     player1CurrentScoreUI.textContent =
// //     currentScore;
// // }else{
// //     player2CurrentScoreUI.textContent =
// //     currentScore;
// //  }



// //   }

// //   function holdDiceHandler(){
// //     console.log('chalo');
// //     if(player1Turn){
// //         totalplayerScore1+=currentScore
// //         player1TotalScoreUI.textContent =
// //         totalplayerScore1;

// //         currentScore = 0
// //         player1CurrentScoreUI.textContent = 0;

// //         if (totalplayerScore1 > winnerScore){
// //             alert(`${player1Name} is the winner`);
// //             return;
// //         }

// //         player1Turn = false;

// //     }else{
         
// //         totalplayerScore2 +=currentScore;
// //         player2TotalScoreUI.textContent =
// //         totalplayerScore2;

// //         currentScore = 0
// //         player2CurrentScoreUI.textContent = 0;

// //         if (totalplayerScore2 > winnerScore){
// //             alert(`${player2Name} is the winner`);
// //             return;
// // }
// //         player1Turn = true;

    
// //     }
// //     player1Area.classList.toggle("active")
// //     player2Area.classList.toggle("active")
// //   }

// //   function resetGameHandler(){
// //  player1Name = prompt(`What is your Name`);
// //  player2Name = prompt(`What is your Name`);

// // document.querySelector('#player1').textContent = player1Name;
// // document.querySelector('#player2').textContent = player2Name;



// //  currentScore = 0;
// //  totalplayerScore1 = 0;
// //  totalplayerScore2 = 0;

 
// //  player1Turn = true;
// //   };

// var player1Name = prompt(`What is your Name`);
// var player2Name = prompt(`What is your Name`);

// document.querySelector('#player1').textContent = player1Name;
// document.querySelector('#player2').textContent = player2Name;

// var winnerScore = 15;

// var player1Turn = true

// var player1Area =  document.querySelector("#player1")
// var player2Area =  document.querySelector("#player2")


// const diceImage = document.querySelector('img');

// const player1CurrentScoreUI= document.querySelector('#player1CurrentScoreUI')
// const player2CurrentScoreUI= document.querySelector('#player2CurrentScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// const player1TotalScoreUI= document.querySelector('#player1TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// const player2TotalScoreUI= document.querySelector('#player2TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai

// let currentScore = 0;
// let totalplayerScore1 = 0;
// let totalplayerScore2 = 0;

//   function rollDiceHandler(){
//    const randomNumber = Math.ceil(Math.random()* 6);
//    console.log( randomNumber ,"==>randomNumber");
//  diceImage.src =`./assets/${randomNumber}.png`;

// if(randomNumber == 1){
//     currentScore = 0;
    
    
//     if(player1Turn){
// player1CurrentScoreUI.textContent =
// currentScore;
// player1Turn = false;
// }else{
// player2CurrentScoreUI.textContent =
// currentScore;
// player1Turn = true;
//     }

// player1Area.classList.toggle("active");
// player2Area.classList.toggle("active");
// return;
// }

// currentScore+= randomNumber;
//  if(player1Turn){
//     player1CurrentScoreUI.textContent =
//     currentScore;
// }else{
//     player2CurrentScoreUI.textContent =
//     currentScore;
//  }



//   }

//   function holdDiceHandler(){
//     console.log('chalo');
//     if(player1Turn){
//         totalplayerScore1+=currentScore
//         player1TotalScoreUI.textContent =
//         totalplayerScore1;

//         currentScore = 0
//         player1CurrentScoreUI.textContent = 0;

//         if (totalplayerScore1 >= winnerScore){
//             alert(`${player1Name} is the winner with ${totalplayerScore1} points`);
//             return;
//         }

//         player1Turn = false;

//     }else{
         
//         totalplayerScore2 +=currentScore;
//         player2TotalScoreUI.textContent =
//         totalplayerScore2;

//         currentScore = 0
//         player2CurrentScoreUI.textContent = 0;

//         if (totalplayerScore2 >= winnerScore){
//             alert(`${player2Name} is the winner with ${totalplayerScore2} points`);
//             return;
// }
//         player1Turn = true;

    
//     }
//     player1Area.classList.toggle("active")
//     player2Area.classList.toggle("active")
//   }

//   function resetGameHandler(){
//  player1Name = prompt(`What is your Name`);
//  player2Name = prompt(`What is your Name`);

// document.querySelector('#player1').textContent = player1Name;
// document.querySelector('#player2').textContent = player2Name;



//  currentScore = 0;
//  totalplayerScore1 = 0;
//  totalplayerScore2 = 0;

 
//  player1Turn = true;
//   };
// var player1Name = prompt(`What is your Name`);
// var player2Name = prompt(`What is your Name`);

// document.querySelector('#player1').textContent = player1Name;
// document.querySelector('#player2').textContent = player2Name;

// var winnerScore = 15;

// var player1Turn = true

// var player1Area =  document.querySelector("#player1")
// var player2Area =  document.querySelector("#player2")


// const diceImage = document.querySelector('img');

// const player1CurrentScoreUI= document.querySelector('#player1CurrentScoreUI')
// const player2CurrentScoreUI= document.querySelector('#player2CurrentScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// const player1TotalScoreUI= document.querySelector('#player1TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai
// const player2TotalScoreUI= document.querySelector('#player2TotalScoreUI')  // Fixed: Yeh line galat thi, ab sahi hai

// let currentScore = 0;
// let totalplayerScore1 = 0;
// let totalplayerScore2 = 0;

// // Initialize UI scores to 0
// player1CurrentScoreUI.textContent = 0;
// player2CurrentScoreUI.textContent = 0;
// player1TotalScoreUI.textContent = 0;
// player2TotalScoreUI.textContent = 0;

//   function rollDiceHandler(){
//    const randomNumber = Math.ceil(Math.random()* 6);
//    console.log( randomNumber ,"==>randomNumber");
//  diceImage.src =`./assets/${randomNumber}.png`;

// if(randomNumber == 1){
//     currentScore = 0;
    
    
//     if(player1Turn){
// player1CurrentScoreUI.textContent =
// currentScore;
// player1Turn = false;
// }else{
// player2CurrentScoreUI.textContent =
// currentScore;
// player1Turn = true;
//     }

// player1Area.classList.toggle("active");
// player2Area.classList.toggle("active");
// return;
// }

// currentScore+= randomNumber;
//  if(player1Turn){
//     player1CurrentScoreUI.textContent =
//     currentScore;
// }else{
//     player2CurrentScoreUI.textContent =
//     currentScore;
//  }



//   }

//   function holdDiceHandler(){
//     console.log('chalo');
//     if(player1Turn){
//         totalplayerScore1+=currentScore
//         player1TotalScoreUI.textContent =
//         totalplayerScore1;

//         currentScore = 0
//         player1CurrentScoreUI.textContent = 0;

//         if (totalplayerScore1 >= winnerScore){
//             alert(`${player1Name} is the winner with ${totalplayerScore1} points`);
//             return;
//         }

//         player1Turn = false;

//     }else{
         
//         totalplayerScore2 +=currentScore;
//         player2TotalScoreUI.textContent =
//         totalplayerScore2;

//         currentScore = 0
//         player2CurrentScoreUI.textContent = 0;

//         if (totalplayerScore2 >= winnerScore){
//             alert(`${player2Name} is the winner with ${totalplayerScore2} points`);
//             return;
// }
//         player1Turn = true;

    
//     }
//     player1Area.classList.toggle("active")
//     player2Area.classList.toggle("active")
//   }

//   function resetGameHandler(){
//  player1Name = prompt(`What is your Name`);
//  player2Name = prompt(`What is your Name`);

// document.querySelector('#player1').textContent = player1Name;
// document.querySelector('#player2').textContent = player2Name;



//  currentScore = 0;
//  totalplayerScore1 = 0;
//  totalplayerScore2 = 0;

//  // Reset UI scores to 0
//  player1CurrentScoreUI.textContent = 0;
//  player2CurrentScoreUI.textContent = 0;
//  player1TotalScoreUI.textContent = 0;
//  player2TotalScoreUI.textContent = 0;
 
//  player1Turn = true;
//   };
var player1Name = prompt(`What is Player 1's Name?`);
var player2Name = prompt(`What is Player 2's Name?`);

document.querySelector('#player1 h1').textContent = player1Name;
document.querySelector('#player2 h1').textContent = player2Name;

var winnerScore = 15;

var player1Turn = true;

var player1Area = document.querySelector("#player1");
var player2Area = document.querySelector("#player2");

const diceImage = document.querySelector('img');

const player1CurrentScoreUI = document.querySelector('#player1CurrentScoreUI');
const player2CurrentScoreUI = document.querySelector('#player2CurrentScoreUI');
const player1TotalScoreUI = document.querySelector('#player1TotalScoreUI');
const player2TotalScoreUI = document.querySelector('#player2TotalScoreUI');

let currentScore = 0;
let totalplayerScore1 = 0;
let totalplayerScore2 = 0;

// Initialize UI scores to 0 and set initial active player
player1CurrentScoreUI.textContent = 0;
player2CurrentScoreUI.textContent = 0;
player1TotalScoreUI.textContent = 0;
player2TotalScoreUI.textContent = 0;
player1Area.classList.add("active");
player2Area.classList.remove("active");

function updateActivePlayer() {
    if (player1Turn) {
        player1Area.classList.add("active");
        player2Area.classList.remove("active");
    } else {
        player2Area.classList.add("active");
        player1Area.classList.remove("active");
    }
}

function rollDiceHandler() {
    const randomNumber = Math.ceil(Math.random() * 6);
    console.log(randomNumber, "==>randomNumber");
    diceImage.src = `./assets/${randomNumber}.png`;

    if (randomNumber == 1) {
        currentScore = 0;
        
        if (player1Turn) {
            player1CurrentScoreUI.textContent = currentScore;
            player1Turn = false;
        } else {
            player2CurrentScoreUI.textContent = currentScore;
            player1Turn = true;
        }

        updateActivePlayer();
        return;
    }

    currentScore += randomNumber;
    if (player1Turn) {
        player1CurrentScoreUI.textContent = currentScore;
    } else {
        player2CurrentScoreUI.textContent = currentScore;
    }
}

// function holdDiceHandler() {
//     console.log('chalo');
//     if (player1Turn) {
//         totalplayerScore1 += currentScore;
//         player1TotalScoreUI.textContent = totalplayerScore1;

//         currentScore = 0;
//         player1CurrentScoreUI.textContent = 0;

//         if (totalplayerScore1 >= winnerScore) {
//             alert(`${player1Name} is the winner with ${totalplayerScore1} points`);
//             return;
//         }

//         player1Turn = false;
//     } else {
//         totalplayerScore2 += currentScore;
//         player2TotalScoreUI.textContent = totalplayerScore2;

//         currentScore = 0;
//         player2CurrentScoreUI.textContent = 0;

//         if (totalplayerScore2 >= winnerScore) {
//             alert(`${player2Name} is the winner with ${totalplayerScore2} points`);
            
           
//             return;
//         }

//         player1Turn = true;
//     }
//     updateActivePlayer();
// }
function holdDiceHandler() {
    console.log('chalo');
    if (player1Turn) {
        totalplayerScore1 += currentScore;
        player1TotalScoreUI.textContent = totalplayerScore1;

        currentScore = 0;
        player1CurrentScoreUI.textContent = 0;

        if (totalplayerScore1 >= winnerScore) {
            alert(`${player1Name} is the winner with ${totalplayerScore1} points`);
            
            // Reset game to 0 without prompting new names
            currentScore = 0;
            totalplayerScore1 = 0;
            totalplayerScore2 = 0;
            player1CurrentScoreUI.textContent = 0;
            player2CurrentScoreUI.textContent = 0;
            player1TotalScoreUI.textContent = 0;
            player2TotalScoreUI.textContent = 0;
            player1Turn = true;
            updateActivePlayer();
            
            return;
        }

        player1Turn = false;
    } else {
        totalplayerScore2 += currentScore;
        player2TotalScoreUI.textContent = totalplayerScore2;

        currentScore = 0;
        player2CurrentScoreUI.textContent = 0;

        if (totalplayerScore2 >= winnerScore) {
            alert(`${player2Name} is the winner with ${totalplayerScore2} points`);
            
            // Reset game to 0 without prompting new names
            currentScore = 0;
            totalplayerScore1 = 0;
            totalplayerScore2 = 0;
            player1CurrentScoreUI.textContent = 0;
            player2CurrentScoreUI.textContent = 0;
            player1TotalScoreUI.textContent = 0;
            player2TotalScoreUI.textContent = 0;
            player1Turn = true;
            updateActivePlayer();
            
            return;
        }

        player1Turn = true;
    }
    updateActivePlayer();
}




function resetGameHandler() {
    player1Name = prompt(`What is Player 1's Name?`);
    player2Name = prompt(`What is Player 2's Name?`);

    document.querySelector('#player1 h1').textContent = player1Name;
    document.querySelector('#player2 h1').textContent = player2Name;

    currentScore = 0;
    totalplayerScore1 = 0;
    totalplayerScore2 = 0;

    // Reset UI scores to 0
    player1CurrentScoreUI.textContent = 0;
    player2CurrentScoreUI.textContent = 0;
    player1TotalScoreUI.textContent = 0;
    player2TotalScoreUI.textContent = 0;

    
    player1Turn = true;
    updateActivePlayer();
}
