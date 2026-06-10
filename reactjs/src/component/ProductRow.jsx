const ProductRow = ({ product, index }) => {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    })
      .format(value)
      .replace("₫", "đ");
  };

  return (
    <tr>
      <th scope="row" className="text-muted">
        {index + 1}
      </th>
      <td className="fw-semibold">{product.name}</td>
      <td className="text-secondary">{product.category}</td>
      <td className="fw-semibold">{formatCurrency(product.price)}</td>
      <td>
        <span
          className={
            product.status === "Còn hàng" ? "badge-instock" : "badge-outstock"
          }
        >
          {product.status}
        </span>
      </td>
    </tr>
  );
};
export default ProductRow;
