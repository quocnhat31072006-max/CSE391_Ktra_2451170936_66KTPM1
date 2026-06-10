import { useState } from "react";

const ProductForm = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    status: "Còn hàng",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.price)
      return alert("Vui lòng nhập đủ thông tin");

    onAddProduct({
      ...formData,
      price: Number(formData.price),
      id: Date.now(),
    });
    setFormData({ name: "", category: "", price: "", status: "Còn hàng" }); // Reset form
  };

  return (
    <div className="card-custom">
      <h2 className="h5 fw-bold mb-1">Thêm sản phẩm mới</h2>
      <p className="text-muted small mb-4">Nhập thông tin sản phẩm vào đây.</p>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label small fw-bold">Tên sản phẩm</label>
          <input
            type="text"
            className="form-control"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label small fw-bold">Danh mục</label>
          <select
            className="form-select"
            value={formData.category}
            onChange={(e) =>
              setFormData({ ...formData, category: e.target.value })
            }
          >
            <option value="">-- Chọn danh mục --</option>
            <option value="Điện thoại">Điện thoại</option>
            <option value="Laptop">Laptop</option>
            <option value="Phụ kiện">Phụ kiện</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label small fw-bold">Giá</label>
          <input
            type="number"
            className="form-control"
            value={formData.price}
            onChange={(e) =>
              setFormData({ ...formData, price: e.target.value })
            }
          />
        </div>
        <div className="mb-4">
          <label className="form-label small fw-bold">Trạng thái</label>
          <select
            className="form-select"
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          >
            <option value="Còn hàng">Còn hàng</option>
            <option value="Hết hàng">Hết hàng</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Thêm sản phẩm
        </button>
      </form>
    </div>
  );
};
export default ProductForm;
