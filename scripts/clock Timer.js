setInterval(function () {
    let {hours,minutes,seconds} = getTime()

    document.querySelector('#clock-digital').innerText = hours + ':' + minutes + ':' + seconds;
}, 1000)


let hour = document.querySelector("#hour");
let minute = document.querySelector("#minute");
let second = document.querySelector("#second");


function clock(){
    let {hours,minutes,seconds} = getTime()

    hour.style.transform = `rotate(${hours * 30 + minutes * 0.5}deg)`;
    minute.style.transform = `rotate(${minutes * 6}deg)`;
    second.style.transform = `rotate(${seconds * 6}deg)`;
}
clock();

setInterval(clock, 1000);


function getTime(){
    let today = new Date();
    let hours = today.getHours();
    let minutes = today.getMinutes();
    let seconds = today.getSeconds();

    return {hours,minutes,seconds};
}