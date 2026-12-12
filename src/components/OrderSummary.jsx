import { formatKip } from "../data.js";

function OrderSummary({ order, onBackToShop }) {
  const deliveryLabel = order.customer.delivery === "home" ? "ສົ່ງບ້ານ" : "ມາຮັບທີ່ຮ້ານ";

  return (
    <div className="summary" data-testid="summary">
      <div className="summary-icon">✓</div>
      <h2 className="checkout-title">ສັ່ງຊື້ສຳເລັດ · Order placed</h2>
      <p>ຂອບໃຈ, <strong>{order.customer.fullName}</strong></p>

      <dl className="summary-list">
        <dt>ວິທີຮັບສິນຄ້າ</dt>
        <dd>{deliveryLabel}</dd>
        {order.customer.address && (
          <>
            <dt>ທີ່ຢູ່</dt>
            <dd>{order.customer.address}</dd>
          </>
        )}
        <dt>ລວມສິນຄ້າ</dt>
        <dd>{formatKip(order.total)}</dd>
        <dt>ຄ່າສົ່ງ</dt>
        <dd>{formatKip(order.customer.deliveryFee || 0)}</dd>
        <dt>ລວມທັງໝົດ</dt>
        <dd><strong>{formatKip(order.grandTotal)}</strong></dd>
      </dl>

      <ul className="cart-list">
        {order.items.map((item) => (
          <li key={item.id} className="cart-item">
            <span className="emoji">{item.emoji}</span>
            <div className="info">
              <div className="name">{item.name} × {item.qty}</div>
              <div className="line">{formatKip(item.price * item.qty)}</div>
            </div>
          </li>
        ))}
      </ul>

      <button className="submit-btn" onClick={onBackToShop}>← ກັບໄປຮ້ານ</button>
    </div>
  );
}

export default OrderSummary;
