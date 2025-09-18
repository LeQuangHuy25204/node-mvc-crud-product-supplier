const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

// Hiển thị danh sách sản phẩm
router.get('/', productController.getAll);

// Hiển thị form thêm sản phẩm
router.get('/new', productController.showNewForm);

// Xử lý thêm sản phẩm
router.post('/', productController.create);

// Hiển thị form sửa sản phẩm
router.get('/edit/:id', productController.showEditForm);

// Xử lý cập nhật sản phẩm
router.put('/:id', productController.update);

// Xóa sản phẩm
router.delete('/:id', productController.delete);

module.exports = router;
