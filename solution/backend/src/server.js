require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const connectDB = require('./config/database');
const { connectRedis } = require('./config/redis');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || ['http://localhost:3000','http://live-shopping.localhost',"http://localhost:3001"],
    methods: ['GET', 'POST']
  }
});

app.set('io', io);

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));


const getOnlineUsersCount = async (eventId) => {
    try {
        const room = io.sockets.adapter.rooms.get(`live-event:${eventId}`);
        return room ? room.size : 0;
    } catch (error) {
        console.error('Error getting online users count:', error);
        return 0;
    }
};

const emitOnlineUsersCount = async (eventId) => {
    const count = await getOnlineUsersCount(eventId);
    io.to(`live-event:${eventId}`).emit('online-users:count', { count });
    console.log(`👥 Online users in event ${eventId}: ${count}`);
};

// Socket.io connection handling
io.on('connection', (socket) => {
  console.log('👤 User connected:', socket.id);

  socket.on('join:live-event', (eventId) => {
    socket.join(`live-event:${eventId}`);
    console.log(`👤 User ${socket.id} joined event: ${eventId}`);
  });

  socket.on('leave:live-event', (eventId) => {
    socket.leave(`live-event:${eventId}`);
    console.log(`👤 User ${socket.id} left event: ${eventId}`);
  });



    socket.on('chat:send-message', async (data) => {
        try {
            const { eventId, message, replyTo, userName } = data;

            const chatMessage = {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                userId: socket.id,
                userName: userName || `User_${socket.id.substring(0, 6)}`,
                message: message,
                timestamp: new Date(),
                replyTo: replyTo || null,
                reactions: {}
            };

            io.to(`live-event:${eventId}`).emit('chat:message', chatMessage);

            console.log(`💬 Message sent to event ${eventId} by socket ${socket.id}`);

        } catch (error) {
            console.error('Error sending message:', error);
            socket.emit('chat:error', { message: 'Failed to send message' });
        }
    });

    socket.on('chat:typing', (data) => {
        const { eventId } = data;
        socket.to(`live-event:${eventId}`).emit('chat:typing', {
            userId: socket.id,
            userName: `User_${socket.id.substring(0, 6)}`
        });
    });

    socket.on('chat:stop-typing', (data) => {
        const { eventId } = data;
        socket.to(`live-event:${eventId}`).emit('chat:stop-typing', {
            userId: socket.id
        });
    });

    socket.on('chat:add-reaction', (data) => {
        const { eventId, messageId, emoji } = data;
        io.to(`live-event:${eventId}`).emit('chat:reaction', {
            messageId,
            emoji,
            userId: socket.id
        });
    });

    socket.on('get:online-users-count', async (eventId) => {
        const count = await getOnlineUsersCount(eventId);
        socket.emit('online-users:count', { count });
    });


  socket.on('disconnect', () => {
    console.log('👤 User disconnected:', socket.id);
  });
});

// Health check route
app.get('/', (req, res) => {
  res.json({
    appname: process.env.APP_NAME,
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// Register Routes
app.use('/api/live-events', require('./routes/liveEventsRoutes'));
app.use('/api/live-events', require('./routes/productFeatureRoutes'));
app.use('/api/live-events', require('./routes/liveEventStatsRoutes'));
app.use('/api/live-events', require('./routes/productRoutes'));

app.use((err, req, res, next) => {
  console.error('❌ Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 4000;

const startServer = async () => {
  try {
    await connectDB();
    await connectRedis();

    server.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Socket.io ready for connections`);
      console.log(`Environment: ${process.env.NODE_ENV}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

module.exports = { app, io };
