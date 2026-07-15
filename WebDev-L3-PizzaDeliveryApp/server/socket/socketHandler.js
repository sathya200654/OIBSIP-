const initializeSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`🔌 Socket connected: ${socket.id}`);

    // User joins their personal room for order updates
    socket.on('joinUserRoom', (userId) => {
      socket.join(`user-${userId}`);
      console.log(`👤 User ${userId} joined room user-${userId}`);
    });

    // Admin joins admin room for new order notifications
    socket.on('joinAdminRoom', () => {
      socket.join('admin-room');
      console.log(`🔑 Admin joined admin-room`);
    });

    socket.on('disconnect', () => {
      console.log(`🔌 Socket disconnected: ${socket.id}`);
    });
  });
};

module.exports = initializeSocket;
