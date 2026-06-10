import ProductRow from "./ProductRow";

const ProductTable = ({ products }) => (
  <div className="card-custom">
    <h2 className="h5 fw-bold mb-1">Danh sách sản phẩm</h2>
    <p className="text-muted small mb-4">
      Dữ liệu được cập nhật thời gian thực.
    </p>
    <div className="table-responsive">
      <table className="table table-hover align-middle">
        <thead>
          <tr>
            <th>STT</th>
            <th>Tên sản phẩm</th>
            <th>Danh mục</th>
            <th>Giá</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p, index) => (
            <ProductRow key={p.id} product={p} index={index} />
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
export default ProductTable;
