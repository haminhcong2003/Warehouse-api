"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("Products", [
      {
        name: "Xi măng Hà Tiên",
        type: "Vật liệu xây dựng",
        price: 75000,
        supplierId: 1,
        stock: 500,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Cát xây tô",
        type: "Vật liệu xây dựng",
        price: 350000, // giá 1 xe tải
        supplierId: 2,
        stock: 200,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Gạch đỏ ống",
        type: "Vật liệu xây dựng",
        price: 1200, // giá 1 viên
        supplierId: 3,
        stock: 10000,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Sắt thép Việt Nhật Φ16",
        type: "Vật liệu xây dựng",
        price: 235000, // giá 1 cây
        supplierId: 4,
        stock: 300,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Products", null, {});
  },
};
