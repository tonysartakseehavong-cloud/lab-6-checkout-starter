import { useState } from "react";
import { DELIVERY_FEE, formatKip, provinces } from "../data.js";

function Checkout({ cart, total, onBack, onPlaceOrder }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    province: "",
    delivery: "",
    address: "",
    payment: "",
    note: "",
    agree: false,
  });
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, type, checked, value } = e.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function validate(formData) {
    const nextErrors = {};

    if (!formData.fullName.trim()) nextErrors.fullName = "ກະລຸນາປ້ອນຊື່ ແລະ ນາມສະກຸນ";
    if (!formData.phone.trim()) {
      nextErrors.phone = "ກະລຸນາປ້ອນເບີໂທ";
    } else if (!/^\d{8,11}$/.test(formData.phone.trim())) {
      nextErrors.phone = "ເບີໂທຕ້ອງເປັນຕົວເລກ 8-11 ຕົວ";
    }
    if (!formData.email.trim()) {
      nextErrors.email = "ກະລຸນາປ້ອນອີເມວ";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      nextErrors.email = "ຮູບແບບອີເມວບໍ່ຖືກຕ້ອງ";
    }
    if (!formData.province) nextErrors.province = "ກະລຸນາເລືອກແຂວງ";
    if (!formData.delivery) nextErrors.delivery = "ກະລຸນາເລືອກວິທີສົ່ງ";
    if (formData.delivery === "home" && !formData.address.trim()) {
      nextErrors.address = "ກະລຸນາປ້ອນທີ່ຢູ່ສົ່ງ";
    }
    if (!formData.payment) nextErrors.payment = "ກະລຸນາເລືອກວິທີຊຳລະ";
    if (!formData.agree) nextErrors.agree = "ກະລຸນາຍອມຮັບເງື່ອນໄຂ";
    return nextErrors;
  }
  

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      onPlaceOrder({ ...formData, deliveryFee, grandTotal });
    }
  }
  

  const deliveryFee = formData.delivery === "home" ? DELIVERY_FEE : 0;
  const grandTotal = total + deliveryFee;

  return (
    <div className="checkout">
      <button type="button" className="back-link" onClick={onBack}>
        ← ກັບໄປຮ້ານ
      </button>
      <h2 className="checkout-title">ຂໍ້ມູນການສັ່ງຊື້ · Checkout</h2>

      <div className="checkout-layout">
        <form onSubmit={handleSubmit} noValidate className="form-card">
          <div className="field">
            <label htmlFor="fullName">ຊື່ ແລະ ນາມສະກຸນ *</label>
            {/* This input is NOT controlled yet — React doesn't know what's typed in it */}
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={formData.fullName}
              onChange={handleChange}
              aria-invalid={Boolean(errors.fullName)}

            />
          </div>

          <div className="field">
            <label htmlFor="phone">ເບີໂທ * <span className="hint">(ຕົວເລກເທົ່ານັ້ນ ເຊັ່ນ 02055512345)</span></label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone && <p className="error">{errors.phone}</p>}
          </div>

          {errors.fullName && <p className="error">{errors.fullName}</p>}

          <div className="field">
            <label htmlFor="email">ອີເມວ *<span className="hint">()</span></label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <div className="field">
            <label htmlFor="province">ແຂວງ *</label>
            <select
              id="province"
              name="province"
              value={formData.province}
              onChange={handleChange}
              aria-invalid={Boolean(errors.province)}
            >
              <option value="">-- ເລືອກແຂວງ --</option>
              {provinces.map((province) => (
                <option key={province} value={province}>{province}</option>
              ))}
            </select>
            {errors.province && <p className="error">{errors.province}</p>}
          </div>

          <fieldset className="field">
            <legend>ທີຮັບສິນຄ້າ *</legend>
            <label className="choice">
              <input type="radio"
               name="delivery" 
               value="pickup"
                checked={formData.delivery === "pickup"} 
                onChange={handleChange} />
              ມາຮັບທີ່ຮ້ານ
            </label>
            <label className="choice">
              <input type="radio"
               name="delivery" value="home"
                checked={formData.delivery === "home"}
                 onChange={handleChange} />
              ສົ່ງເຖິງບ້ານ · +{formatKip(DELIVERY_FEE)}
            </label>
            {errors.delivery && <p className="error">{errors.delivery}</p>}
          </fieldset>

          {formData.delivery === "home" && (
            <div className="field">
              <label htmlFor="address">ທີ່ຢູ່ຈັດສົ່ງ *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleChange}
                aria-invalid={Boolean(errors.address)}
              />
              {errors.address && <p className="error">{errors.address}</p>}
            </div>
          )}

          <div className="field">
            <label htmlFor="payment">ວິທີຊຳລະ *</label>
            <select
              id="payment"
              name="payment"
              value={formData.payment}
              onChange={handleChange}
              aria-invalid={Boolean(errors.payment)}
            >
              <option value="">-- ເລືອກວິທີຊຳລະ --</option>
              <option value="card">ເງີນສົດ</option>
              <option value="cod">ຈ່າຍເວລາຮັບສິນຄ້າ (COD)</option>
              <option value="bank">ໂອນຜ່ານທະນາຄານ</option>
              <option value="wallet">ເງິນອອນໄລນ໌</option>
            </select>
            {errors.payment && <p className="error">{errors.payment}</p>}
          </div>

          <div className="field">
            <label htmlFor="note">ໝາຍເຫດ <span className= "hint">
              ({formData.note.length}/200)</span></label>
            <textarea
             id="note"
             rows={3}
             name="note"
             value={formData.note} onChange={handleChange} />
          </div>

          <div className="field">
            <label className="choice">
              <input
               type="checkbox"
               name="agree"
                checked={formData.agree} 
               onChange={handleChange} />
              ຂ້ອຍືນຍັນເງື່ອນໄຂການສັ່ງຊື້ *
            </label>
            {errors.agree && <p className="error">{errors.agree}</p>}
          </div>

          <button type="submit" className="submit-btn">ຢືນຢັນການສັ່ງຊື້</button>
        </form>

        <aside className="recap">
          <div className="cart-title">ສິ່ງທີ່ສັ່ງ</div>
          <ul className="cart-list">
            {cart.map((item) => (
              <li key={item.id} className="cart-item">
                <span className="emoji">{item.emoji}</span>
                <div className="info">
                  <div className="name">{item.name} × {item.qty}</div>
                  <div className="line">{formatKip(item.price * item.qty)}</div>
                </div>
              </li>
            ))}
          </ul>
          <div className="recap-row"><span>ສິນຄ້າ</span><span>{formatKip(total)}</span></div>
          <div className="recap-row"><span>ຄ່າສົ່ງ</span><span>{formatKip(deliveryFee)}</span></div>
          <div className="total">
            <span>ລວມທັງໝົດ</span>
            <b data-testid="grand-total">{formatKip(grandTotal)}</b>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
