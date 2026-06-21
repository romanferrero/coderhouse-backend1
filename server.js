const { createServer } = require('http');
const app = require('./src/app');
const { Server } = require('socket.io');
const connectDB = require('./src/config/db');
require('dotenv').config();

const PORT = process.env.PORT || 8080;
const httpServer = createServer(app);
const io = new Server(httpServer);

// Make io accessible from routes
app.set('io', io);

// Socket.IO connection
io.on('connection', (socket) => {
    console.log('Cliente conectado:', socket.id);
    socket.on('disconnect', () => {
        console.log('Cliente desconectado:', socket.id);
    });
});

// Connect to MongoDB and start server
connectDB().then(() => {
    httpServer.listen(PORT, () => {
        console.log(`Servidor escuchando en puerto ${PORT}`);
    });
}).catch((err) => {
    console.error('Error al conectar a MongoDB:', err.message);
    process.exit(1);
});
