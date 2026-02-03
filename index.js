
let homeScore = document.getElementById("homeCount")
let guestScore = document.getElementById("guestCount")

let homeCount = 0
let guestCount = 0

function add1PHome() {
    homeCount += 1
    homeScore.textContent = homeCount
}

function add2PHome() {
    homeCount += 2
    homeScore.textContent = homeCount
}

function add3PHome() {
    homeCount += 3
    homeScore.textContent = homeCount
}

function add1PGuest() {
    guestCount += 1
    guestScore.textContent = guestCount
}

function add2PGuest() {
    guestCount += 2
    guestScore.textContent = guestCount
}

function add3PGuest() {
    guestCount += 3
    guestScore.textContent = guestCount
}

function reset() {
    homeCount = 0
    guestCount = 0
    homeScore.textContent = homeCount
    guestScore.textContent = guestCount
}