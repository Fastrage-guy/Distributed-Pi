var socket = io();
var number = 100000000;
var logs = ["Important information will go here"];

function logtodiv(message) {
    logs.push(message);
    if (logs.length > 100) logs.shift();
    document.getElementById("log").innerHTML = logs.join("<br />");
}

socket.on('info', function(data) {
    logtodiv("Estimated pi: " + data.pi + " (4*" + data.inside + "/" + data.total + ")");
});

function startComputation() {
    var inside = 0;
    var i = 0;
    while(i < number) {
        var x = Math.random();
        var y = Math.random();
        if (x*x + y*y <= 1) inside += 1;

        i++;
    }
    socket.emit('computed data', { inside: inside, total: number });
    setTimeout(startComputation, 0);
}

window.onload = function() {
    console.log("started");
    setTimeout(startComputation, 0);
};