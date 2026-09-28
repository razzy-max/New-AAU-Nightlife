const MODES = [
  {
    value: 'none',
    title: 'No tickets',
    description: 'Info-only event page. Guests cannot buy or register.',
  },
  {
    value: 'paid',
    title: 'Paid tickets',
    description: 'Guests buy tickets online through Paystack.',
  },
  {
    value: 'free',
    title: 'Free registration',
    description: 'Guests register with name, email and phone. No payment.',
  },
];

// Admin selector for how guests get into an event: nothing, paid tickets or free registration
function TicketingModePicker({ value, onChange }) {
  return (
    <div className="form-group">
      <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '10px' }}>
        How do guests get in?
      </label>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '10px',
        }}
      >
        {MODES.map((mode) => {
          const selected = value === mode.value;
          return (
            <label
              key={mode.value}
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                padding: '12px',
                border: selected ? '2px solid #DAA520' : '1px solid #ddd',
                borderRadius: '8px',
                backgroundColor: selected ? 'rgba(218, 165, 32, 0.1)' : 'white',
                cursor: 'pointer',
              }}
            >
              <input
                type="radio"
                name="ticketMode"
                value={mode.value}
                checked={selected}
                onChange={() => onChange(mode.value)}
                style={{ marginTop: '3px' }}
              />
              <span>
                <strong style={{ display: 'block', color: '#333' }}>{mode.title}</strong>
                <span style={{ fontSize: '13px', color: '#666' }}>{mode.description}</span>
              </span>
            </label>
          );
        })}
      </div>

      {value === 'free' && (
        <div
          style={{
            marginTop: '14px',
            padding: '12px 14px',
            backgroundColor: '#e8f7ee',
            border: '1px solid #9ad3ae',
            borderRadius: '8px',
            color: '#1e6b3a',
            fontSize: '14px',
            lineHeight: 1.5,
          }}
        >
          Guests will see a clear <strong>FREE</strong> badge and a "Register for Free" form. Each
          email can register once and gets an entry pass by email. Registrations appear in
          Tickets and the sales monitor link, like paid tickets.
        </div>
      )}
    </div>
  );
}

export default TicketingModePicker;
