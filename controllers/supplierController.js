const Supplier = require('../models/Supplier');

module.exports = {
  // Hiển thị danh sách nhà cung cấp
  async getAll(req, res) {
    const suppliers = await Supplier.find();
    res.render('suppliers/index', { suppliers });
  },

  // Hiển thị form thêm nhà cung cấp
  async showNewForm(req, res) {
    res.render('suppliers/new');
  },

  // Xử lý thêm nhà cung cấp
  async create(req, res) {
    const supplier = new Supplier(req.body);
    await supplier.save();
    res.redirect('/suppliers');
  },

  // Hiển thị form sửa nhà cung cấp
  async showEditForm(req, res) {
    const supplier = await Supplier.findById(req.params.id);
    res.render('suppliers/edit', { supplier });
  },

  // Xử lý cập nhật nhà cung cấp
  async update(req, res) {
    await Supplier.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.redirect('/suppliers');
  },

  // Xóa nhà cung cấp
  async delete(req, res) {
    await Supplier.findByIdAndDelete(req.params.id);
    res.redirect('/suppliers');
  }
};
