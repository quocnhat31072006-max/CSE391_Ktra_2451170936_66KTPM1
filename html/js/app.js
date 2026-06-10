// app.js
document.addEventListener("DOMContentLoaded", function () {
    const tableBody = document.getElementById("productTableBody");

    // Hàm chuyển đổi số sang định dạng tiền tệ (đ)
    function formatCurrency(value) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
            .format(value)
            .replace('₫', 'đ');
    }

    // Hàm render danh sách sản phẩm theo chuẩn Semantic
    function renderProducts() {
        tableBody.innerHTML = ""; 
        
        products.forEach((product, index) => {
            const statusBadge = product.status === "Còn hàng" 
                ? `<span class="badge-instock">Còn hàng</span>` 
                : `<span class="badge-outstock">Hết hàng</span>`;

            const row = `
                <tr>
                    <th scope="row" class="fw-semibold text-muted">${index + 1}</th>
                    <td class="fw-semibold text-dark">${product.name}</td>
                    <td class="text-secondary">${product.category}</td>
                    <td class="fw-semibold text-dark">${formatCurrency(product.price)}</td>
                    <td>${statusBadge}</td>
                </tr>
            `;
            tableBody.innerHTML += row;
        });
    }

    renderProducts();
});