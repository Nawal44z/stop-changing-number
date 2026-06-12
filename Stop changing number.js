<!DOCTYPE html>
<html>
<head>
    <title>Stop Changing Numbers</title>
  
<style>
body {
    font-family: Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background: #f4f4f4;
}

.container {
    text-align: center;
}

#number {
    font-size: 60px;
    margin: 20px 0;
    font-weight: bold;
}

button {
    padding: 10px 20px;
    font-size: 18px;
    cursor: pointer;
}
</style>
</head>
<body>

    <div class="container">
        <h1>Stop Changing Numbers</h1>
        <div id="number">0</div>
        <button id="stopBtn">Stop</button>
    </div>

    <script> let number = 0;

const numberDisplay = document.getElementById("number");
const stopBtn = document.getElementById("stopBtn");

const timer = setInterval(() => {
    number++;
    numberDisplay.textContent = number;
}, 100);

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    stopBtn.disabled = true;
    stopBtn.textContent = "Stopped";
});</script>
</body>
</html>