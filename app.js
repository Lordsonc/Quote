document.getElementById('one').addEventListener('click', handClick);
document.getElementById('two').addEventListener('click', handClicks);


function handClick() {
    let result = '';
    let answer = 'Yes';

    if (answer === 'Yes') {
        document.getElementById('outputs').innerHTML =
         `<img src="../pictures/wedding.jpg" width="300" alt="Description">`
        }
        setTimeout(function() {
        document.getElementById('outputs').innerHTML = '';
    }, 2000)
    }
    

function handClicks() {
    let result = '';
    let answer = 'No';

    if (answer === 'No') {
        document.getElementById('outputs').innerHTML =
         `<img src="../pictures/lovely wife.jpg" width="300" alt="Description">`
    }
    setTimeout(function() {
        document.getElementById('outputs').innerHTML = '';
    }, 2000)
}

