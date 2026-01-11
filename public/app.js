var seconds = 0
var minutes = 0
var hours = 0
var timer = null

function time() {
    if (timer !== null) return
    timer = setInterval(start, 1000)

}

function start() {

    seconds++

    if (seconds == 60) {
        seconds = 0;
        minutes++
    }

    if (minutes == 60) {
        minutes = 0;
        hours++
    }
    updateDisplay()
}

function stop() {
    clearInterval(timer)
    timer = null
}
function reset() {
    stop();
    seconds = 0;
    minutes = 0;
    hours = 0;
    updateDisplay();
}


function updateDisplay() {
    let h = hours < 10 ? "0" + hours : hours
    let m = minutes < 10 ? "0" + minutes : minutes
    let s = seconds < 10 ? "0" + seconds : seconds
    document.getElementById("display").innerText = h + ":" + m + ":" + s
}