const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const http = require('http'); 
const { Server } = require('socket.io'); 
const restRoutes = require('./rest');

const app = express();
app.get('/', (req, res) => {
    res.redirect('/items');
});
const server = http.createServer(app); 
const io = new Server(server); 

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

let activeUsers = {};

io.on('connection', (socket) => {
    socket.on('join', (username) => {
        activeUsers[socket.id] = username;
        io.emit('update-user-list', Object.values(activeUsers)); 
        io.emit('message', { user: 'Система', text: `${username} вошел в чат` });
    });

    socket.on('chat-message', (msg) => {
        io.emit('message', { user: activeUsers[socket.id], text: msg });
    });

    socket.on('disconnect', () => {
        const username = activeUsers[socket.id];
        if (username) {
            delete activeUsers[socket.id];
            io.emit('update-user-list', Object.values(activeUsers));
            io.emit('message', { user: 'Система', text: `${username} покинул чат` });
        }
    });
});

app.use('/', restRoutes);

app.get('/chat-page', (req, res) => {
    res.render('chat');
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Сервер запущен: ${PORT}`);
});