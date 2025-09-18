const Product = require('../models/Product');
const Supplier = require('../models/Supplier');

module.exports = {
	// Hiển thị danh sách sản phẩm
	async getAll(req, res) {
		const products = await Product.find().populate('supplierId');
		res.render('products/index', { products });
	},

	// Hiển thị form thêm sản phẩm
	async showNewForm(req, res) {
		const suppliers = await Supplier.find();
		res.render('products/new', { suppliers });
	},

	// Xử lý thêm sản phẩm
	async create(req, res) {
		const product = new Product(req.body);
		await product.save();
		res.redirect('/products');
	},

	// Hiển thị form sửa sản phẩm
	async showEditForm(req, res) {
		const product = await Product.findById(req.params.id).populate('supplierId');
		const suppliers = await Supplier.find();
		res.render('products/edit', { product, suppliers });
	},

	// Xử lý cập nhật sản phẩm
	async update(req, res) {
		await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
		res.redirect('/products');
	},

	// Xóa sản phẩm
	async delete(req, res) {
		await Product.findByIdAndDelete(req.params.id);
		res.redirect('/products');
	}
};
