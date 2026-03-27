import { useState } from 'react';
import { useNavigate } from 'react-router-dom';


function Checkout({ cart, clearCart }) {
  const navigate  = useNavigate();
  const [step,    setStep]    = useState(1); 
  const [errors,  setErrors]  = useState({});

  const [form, setForm] = useState({
 
    firstName: '', lastName: '', email: '',
    phone: '', address: '', city: '', zip: '',

    cardName: '', cardNumber: '', expiry: '', cvv: '',
  });

 
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  
  const validateShipping = () => {
    const err = {};
    if (!form.firstName.trim())    err.firstName = '❌ Required';
    if (!form.lastName.trim())     err.lastName  = '❌ Required';
    if (!/\S+@\S+\.\S+/.test(form.email)) err.email = '❌ Valid email required';
    if (form.phone.length < 10)    err.phone     = '❌ Min 10 digits';
    if (!form.address.trim())      err.address   = '❌ Required';
    if (!form.city.trim())         err.city      = '❌ Required';
    return err;
  };


  const validatePayment = () => {
    const err = {};
    if (!form.cardName.trim())         err.cardName   = '❌ Required';
    if (form.cardNumber.replace(/\s/g, '').length < 16) err.cardNumber = '❌ 16 digits required';
    if (!form.expiry.match(/^\d{2}\/\d{2}$/))           err.expiry     = '❌ Format MM/YY';
    if (form.cvv.length < 3)           err.cvv        = '❌ 3 digits required';
    return err;
  };

  
  const nextStep = () => {
    const err = step === 1 ? validateShipping() : validatePayment();
    if (Object.keys(err).length > 0) { setErrors(err); return; }
    if (step === 2) {
      clearCart();
      setStep(3);
    } else {
      setStep(step + 1);
    }
  };


  const inputStyle = (field) => ({
    width: '100%', padding: '11px 14px', borderRadius: '8px',
    border: errors[field] ? '2px solid #e63946' : '2px solid #e0e0e0',
    fontSize: '14px', outline: 'none', boxSizing: 'border-box',
  });

  const labelStyle = { fontSize: '12px', fontWeight: '700', color: '#888', marginBottom: '5px', display: 'block' };


  const steps = ['Shipping', 'Payment', 'Confirmed'];

 
  if (step === 3) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <div style={{ fontSize: '80px', marginBottom: '16px' }}>🎉</div>
        <h2 style={{ color: '#2ecc71', fontSize: '32px', fontWeight: '800', marginBottom: '10px' }}>
          Order Confirmed!
        </h2>
        <p style={{ color: '#888', fontSize: '16px', marginBottom: '8px' }}>
          Thank you, {form.firstName}! Your order has been placed.
        </p>
        <p style={{ color: '#aaa', fontSize: '14px', marginBottom: '32px' }}>
          A confirmation will be sent to <strong>{form.email}</strong>
        </p>
        <div style={{
          backgroundColor: 'white', borderRadius: '14px',
          padding: '20px', display: 'inline-block',
          boxShadow: '0 4px 16px rgba(0,0,0,0.1)', marginBottom: '32px',
        }}>
          <p style={{ fontSize: '13px', color: '#888' }}>Order Total</p>
          <p style={{ fontSize: '28px', fontWeight: '800', color: '#e63946' }}>
            Rs. {(total + (total >= 2000 ? 0 : 150)).toLocaleString()}
          </p>
        </div>
        <br />
        <button
          onClick={() => navigate('/')}
          style={{
            padding: '13px 36px', backgroundColor: '#e63946',
            color: 'white', border: 'none', borderRadius: '10px',
            cursor: 'pointer', fontWeight: '700', fontSize: '16px',
          }}>
          🏠 Back to Home
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '36px 40px', maxWidth: '700px', margin: '0 auto' }}>

     
      <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#2c3e50', marginBottom: '28px' }}>
        🧾 Checkout
      </h1>


      <div style={{ display: 'flex', marginBottom: '32px', position: 'relative' }}>
        {steps.map((s, i) => (
          <div key={s} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%', margin: '0 auto 6px',
              backgroundColor: step > i + 1 ? '#2ecc71' : step === i + 1 ? '#e63946' : '#e0e0e0',
              color: 'white', fontWeight: '800', fontSize: '16px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {step > i + 1 ? '✓' : i + 1}
            </div>
            <div style={{ fontSize: '12px', fontWeight: '600', color: step === i + 1 ? '#e63946' : '#aaa' }}>
              {s}
            </div>
          </div>
        ))}
      </div>

     
      <div style={{
        backgroundColor: 'white', borderRadius: '16px',
        padding: '28px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
      }}>

      
        {step === 1 && (
          <>
            <h3 style={{ fontWeight: '800', color: '#2c3e50', marginBottom: '22px', fontSize: '18px' }}>
              📦 Shipping Information
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

              {[
                { label: 'First Name', name: 'firstName', placeholder: 'e.g. Ali' },
                { label: 'Last Name',  name: 'lastName',  placeholder: 'e.g. Khan' },
              ].map(f => (
                <div key={f.name}>
                  <label style={labelStyle}>{f.label.toUpperCase()}</label>
                  <input name={f.name} placeholder={f.placeholder} value={form[f.name]} onChange={handle} style={inputStyle(f.name)} />
                  {errors[f.name] && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors[f.name]}</p>}
                </div>
              ))}

              <div>
                <label style={labelStyle}>EMAIL</label>
                <input name="email" placeholder="ali@email.com" value={form.email} onChange={handle} style={inputStyle('email')} />
                {errors.email && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.email}</p>}
              </div>

              <div>
                <label style={labelStyle}>PHONE</label>
                <input name="phone" placeholder="0300-1234567" value={form.phone} onChange={handle} style={inputStyle('phone')} />
                {errors.phone && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.phone}</p>}
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>ADDRESS</label>
                <input name="address" placeholder="Street address" value={form.address} onChange={handle} style={inputStyle('address')} />
                {errors.address && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.address}</p>}
              </div>

              <div>
                <label style={labelStyle}>CITY</label>
                <input name="city" placeholder="Karachi" value={form.city} onChange={handle} style={inputStyle('city')} />
                {errors.city && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.city}</p>}
              </div>

              <div>
                <label style={labelStyle}>ZIP CODE</label>
                <input name="zip" placeholder="75000" value={form.zip} onChange={handle} style={inputStyle('zip')} />
              </div>

            </div>
          </>
        )}

      
        {step === 2 && (
          <>
            <h3 style={{ fontWeight: '800', color: '#2c3e50', marginBottom: '22px', fontSize: '18px' }}>
              💳 Payment Details
            </h3>

    
            <div style={{
              backgroundColor: '#f8f9fa', borderRadius: '10px',
              padding: '14px 18px', marginBottom: '22px',
              display: 'flex', justifyContent: 'space-between',
            }}>
              <span style={{ color: '#555' }}>{cart.reduce((s, i) => s + i.qty, 0)} items</span>
              <span style={{ fontWeight: '800', color: '#e63946' }}>
                Rs. {(total + (total >= 2000 ? 0 : 150)).toLocaleString()}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

              <div>
                <label style={labelStyle}>CARDHOLDER NAME</label>
                <input name="cardName" placeholder="As on card" value={form.cardName} onChange={handle} style={inputStyle('cardName')} />
                {errors.cardName && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.cardName}</p>}
              </div>

              <div>
                <label style={labelStyle}>CARD NUMBER</label>
                <input name="cardNumber" placeholder="1234 5678 9012 3456" value={form.cardNumber} maxLength={19} onChange={handle} style={inputStyle('cardNumber')} />
                {errors.cardNumber && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.cardNumber}</p>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}>EXPIRY DATE</label>
                  <input name="expiry" placeholder="MM/YY" value={form.expiry} maxLength={5} onChange={handle} style={inputStyle('expiry')} />
                  {errors.expiry && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.expiry}</p>}
                </div>
                <div>
                  <label style={labelStyle}>CVV</label>
                  <input name="cvv" placeholder="123" value={form.cvv} maxLength={3} onChange={handle} style={inputStyle('cvv')} type="password" />
                  {errors.cvv && <p style={{ color: '#e63946', fontSize: '11px', marginTop: '3px' }}>{errors.cvv}</p>}
                </div>
              </div>

            </div>
          </>
        )}

  
        <div style={{ display: 'flex', gap: '12px', marginTop: '28px' }}>
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              style={{
                flex: 1, padding: '13px',
                backgroundColor: 'white', color: '#e63946',
                border: '2px solid #e63946', borderRadius: '10px',
                cursor: 'pointer', fontWeight: '700', fontSize: '15px',
              }}>
              ← Back
            </button>
          )}
          <button
            onClick={nextStep}
            style={{
              flex: 2, padding: '13px',
              backgroundColor: '#e63946', color: 'white',
              border: 'none', borderRadius: '10px',
              cursor: 'pointer', fontWeight: '700', fontSize: '15px',
            }}>
            {step === 2 ? '🎉 Place Order' : 'Continue →'}
          </button>
        </div>

      </div>
    </div>
  );
}

export default Checkout;