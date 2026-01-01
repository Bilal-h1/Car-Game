const carsContainer = document.getElementById("cars-container");
const redLight = document.getElementById("red");
const yellowLight = document.getElementById("yellow");
const greenLight = document.getElementById("green");
const challan = document.getElementById("challan");
const alertSound = document.getElementById("alertSound");
const violationLog = document.getElementById("violationLog");

let signalColor = "red";
let systemPaused = false;
let maxAllowedSpeed = 4;

function setSignal(color) {
    redLight.classList.remove("active");
    yellowLight.classList.remove("active");
    greenLight.classList.remove("active");

    if (color === "red") redLight.classList.add("active");
    if (color === "yellow") yellowLight.classList.add("active");
    if (color === "green") greenLight.classList.add("active");

    signalColor = color;
}

setSignal("red");

setInterval(() => {
    if (systemPaused) return;

    if (signalColor === "red") setSignal("green");
    else if (signalColor === "green") setSignal("yellow");
    else setSignal("red");
}, 5000);

class Car {
    constructor(bottom) {
        this.car = document.createElement("img");
        this.car.src = "car.png";
        this.car.className = "car";
        this.car.style.bottom = bottom + "px";

        this.position = 0;
        this.speed = Math.floor(Math.random() * 3) + 3;
        this.violated = false;

        carsContainer.appendChild(this.car);
        this.move();
    }

    move() {
        this.interval = setInterval(() => {
            if (systemPaused) return;

            if (signalColor === "red" && this.position >= 280 && !this.violated) {
                this.violated = true;

                const reason =
                    this.speed > maxAllowedSpeed
                        ? "Overspeeding on Red Light"
                        : "Red Light Violation";

                issueChallan(reason);
                logViolation(reason, this.speed);

                clearInterval(this.interval);
                return;
            }

            this.position += this.speed;
            this.car.style.left = this.position + "px";

            if (this.position > 750) {
                clearInterval(this.interval);
                this.car.remove();
            }
        }, 30);
    }
}

function spawnCars() {
    new Car(40);
    new Car(120);
    new Car(200);
}

spawnCars();
setInterval(spawnCars, 8000);

function issueChallan(text) {
    challan.textContent = "Challan Issued: " + text;
    challan.classList.remove("hidden");
    alertSound.play();

    setTimeout(() => {
        challan.classList.add("hidden");
    }, 3000);
}

function logViolation(reason, speed) {
    const time = new Date().toLocaleTimeString();
    const li = document.createElement("li");
    li.textContent = `[${time}] ${reason} | Speed: ${speed}`;
    violationLog.prepend(li);
}

const ADMIN_PASSWORD = "traffic123";
let adminAuthenticated = false;

const adminLoginBox = document.getElementById("adminLogin");
const adminPanel = document.getElementById("adminPanel");
const loginError = document.getElementById("loginError");

function adminLogin() {
    const input = document.getElementById("adminPassword").value;
    if (input === ADMIN_PASSWORD) {
        adminAuthenticated = true;
        adminLoginBox.classList.add("hidden");
        adminPanel.classList.remove("hidden");
        loginError.classList.add("hidden");
    } else {
        loginError.classList.remove("hidden");
    }
}

function adminLogout() {
    adminAuthenticated = false;
    adminPanel.classList.add("hidden");
    adminLoginBox.classList.remove("hidden");
}

function adminSetSignal(color) {
    if (!adminAuthenticated) return;
    setSignal(color);
}

function updateSpeedLimit() {
    if (!adminAuthenticated) return;
    maxAllowedSpeed = parseInt(document.getElementById("speedLimit").value);
}

function pauseSystem() {
    if (!adminAuthenticated) return;
    systemPaused = true;
}

function resumeSystem() {
    if (!adminAuthenticated) return;
    systemPaused = false;
}