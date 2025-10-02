import app from "./app.js";
import sequelize from "./db.js";

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Tạo database nếu chưa tồn tại
    await sequelize.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME};`);
    console.log("✅ Database checked/created");

    // Kết nối vào database
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    // Tạo bảng nếu chưa tồn tại
    await sequelize.sync({ alter: true });
    console.log("✅ Tables synced");

    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Unable to start server:", err);
    process.exit(1);
  }
};

startServer();
