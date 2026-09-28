import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API_BASE_URL from '../config';
import { getUserData } from '../utils/userAuth';

const inputStyle = {
  width: '100%',
  padding: '12px',
  border: '1px solid #ddd',
  borderRadius: '5px',
  fontFamily: 'Arial, sans-serif',
  fontSize: '14px',
};

const labelStyle = { display: 'block', marginBottom: '8px', fontWeight: 'bold' };

// Public registration form for free events: collects name/email/phone, no payment
function FreeRegistrationForm({ event }) {
  const navigate = useNavigate();
  const userData = getUserData();
  const [name, setName] = useState(userData?.name || '');
  const [email, setEmail] = useState(userData?.email || '');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setNotice('');

    const nameStr = name.trim();
    const emailStr = email.trim();
    const whatsappStr = whatsapp.trim();

    if (!nameStr || !emailStr || !whatsappStr) {
      setError('Please fill in your name, email and phone number.');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(emailStr)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/api/tickets/register/${event._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: nameStr, email: emailStr, whatsapp: whatsappStr }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.alreadyRegistered) {
        setNotice(data.message);
        setSubmitting(false);
        return;
      }
      if (!response.ok || !data.orderId) {
        throw new Error(data.message || 'Registration failed. Please try again.');
      }

      navigate(`/order-confirmation/${data.orderId}`);
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        backgroundColor: '#fff',
        padding: '30px',
        border: '2px solid #2e9e5b',
        borderRadius: '8px',
      }}
    >
      <span
        style={{
          display: 'inline-block',
          backgroundColor: '#2e9e5b',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '13px',
          letterSpacing: '1px',
          padding: '6px 12px',
          borderRadius: '999px',
          marginBottom: '12px',
        }}
      >
        FREE EVENT
      </span>
      <h2 style={{ color: '#DAA520', margin: '0 0 12px 0', fontFamily: 'Georgia, serif' }}>
        Register for Free
      </h2>

      <div
        style={{
          backgroundColor: '#e8f7ee',
          border: '1px solid #9ad3ae',
          borderRadius: '8px',
          padding: '14px 16px',
          marginBottom: '25px',
          color: '#1e6b3a',
          lineHeight: 1.6,
        }}
      >
        <strong>This event is completely free. You won't be asked to pay anything.</strong>
        <br />
        We just need your details to save your spot. Once you register, your free entry pass is
        sent to your email right away.
      </div>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Full Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={labelStyle}>Email Address *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            style={inputStyle}
          />
        </div>
        <div style={{ marginBottom: '25px' }}>
          <label style={labelStyle}>Phone / WhatsApp Number *</label>
          <input
            type="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="e.g., +234 123 456 7890"
            style={inputStyle}
          />
        </div>

        {error && (
          <div style={{ color: 'red', marginBottom: '15px', fontWeight: 'bold' }}>{error}</div>
        )}
        {notice && (
          <div
            style={{
              color: '#1e6b3a',
              backgroundColor: '#e8f7ee',
              border: '1px solid #9ad3ae',
              borderRadius: '5px',
              padding: '10px 12px',
              marginBottom: '15px',
              fontWeight: 'bold',
            }}
          >
            {notice}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          style={{
            width: '100%',
            padding: '15px',
            backgroundColor: submitting ? '#ccc' : '#2e9e5b',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: submitting ? 'not-allowed' : 'pointer',
          }}
        >
          {submitting ? 'Registering...' : 'Register for Free'}
        </button>
        <p style={{ textAlign: 'center', color: '#666', fontSize: '13px', margin: '10px 0 0 0' }}>
          No payment or card details needed.
        </p>
      </form>
    </div>
  );
}

export default FreeRegistrationForm;
