// 'use strict';
// document.querySelector('.message');
// console.log('322');
// console.log('234');
// document.querySelector('.message').textContent = 'Correct number🎉';
// console.log(document.querySelector('.message'));       
// document.querySelector('.number').textContent = 20;
// document.querySelector('.score').textContent = 20;
// console.log(document.querySelector('.guess').value)
// document.querySelector('.guess').value = '23';

'use strict';
// doc query selector 
// math.trunk(math.random() * 20)
// textContent
//addEventListener('type', function(){})


let randomNumber = Math.trunc(Math.random()*20) + 1;
let msg = document.querySelector('.message');
let score = 20;
let highscore = 0;


document.querySelector('.check').addEventListener('click',function() {
    let guess = Number(document.querySelector('.guess').value);
    
    if(!guess) {
        msg.textContent = 'Enter the no.'
    }
    else if(guess === randomNumber) {
        msg.textContent = 'Correct Number🎉';
        msg.style.backgroundColor = '#9fb5a5'
        document.querySelector('body').style.backgroundColor = '#32a852'
        document.querySelector('.number').style.width = '30rem';
        document.querySelector('.number').textContent = randomNumber;
        if(score > highscore) {
            highscore = score;
        document.querySelector('.highscore').textContent = highscore;
        }
    }
    else if(guess !== randomNumber) {
        if(score > 1) {
        guess > randomNumber ? msg.textContent = 'Number too high!': msg.textContent = 'Number too low!';
        score--;
        document.querySelector('.score').textContent = score;
        }
        else {
            msg.textContent = 'Game Over';
            document.querySelector('.score').textContent = 0;
        }
    }
});

document.querySelector('.again').addEventListener('click',function() {
    score = 20;
    msg.textContent = 'Start Guessing...'
    document.querySelector('.number').textContent = '?';
    randomNumber = Math.trunc(Math.random()*20) + 1
    document.querySelector('.guess').value = '';
    document.querySelector('.score').textContent = score;
    document.querySelector('body').style.backgroundColor = 'rgb(25, 47, 85)'
    document.querySelector('.number').style.width = '15rem';
})



