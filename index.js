var express = require('express');
var app = express();
var path = require('path');
var server = require('http').createServer(app);
var io = require('socket.io')(server);
var port = 8080;

server.listen(port, function() {
	console.log('Server listening at port %d', port);
});

console.log('here');
app.use(express.static(path.join(__dirname, 'public')));

var inside = 0;
var total = 0;
io.on('connection', function(socket) {
    socket.on('computed data', function(data) {
        inside += data.inside;
        total += data.total;
        console.log("Recieved data from client");
    });
});

setInterval(function() {
    if(total > 0) {
        var pi = 4 * inside / total;
        io.emit('info', {"pi": pi, "total": total, "inside": inside});
        console.log('Server pi estimate:', pi);
    }
}, 5000);