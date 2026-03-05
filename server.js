const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Servir los archivos estáticos de la carpeta "public"
app.use(express.static('public'));

io.on('connection', (socket) => {
    let userName = '';

    // Cuando un usuario entra y manda su nombre
    socket.on('join', (name) => { // socket.on hace que el servidor escuche un evento específico, en este caso 'join'
        userName = name || 'Anónimo'; 
        // Broadcast a TODOS de que alguien entró
        io.emit('chat message', `${userName} se conectó`); // io.emit envía a TODOS los conectados, incluido el que se unió
    });

    // Cuando el servidor recibe un mensaje de un usuario
    socket.on('chat message', (msg) => { 
        // Lo reenvía a TODOS los conectados
        io.emit('chat message', `<b>${userName}:</b> ${msg}`); 
    });

    // Cuando un usuario cierra la pestaña/navegador
    socket.on('disconnect', () => {
        if (userName) {
            io.emit('chat message', `${userName} se desconectó`); 
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});