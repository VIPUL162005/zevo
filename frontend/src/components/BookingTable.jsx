import './BookingTable.css';

const statusMeta = {
  active:    { label: 'Active',    cls: 'badge-amber' },
  completed: { label: 'Completed', cls: 'badge-muted' },
  cancelled: { label: 'Cancelled', cls: 'badge-booked' },
};

export default function BookingTable({ bookings }) {
  if (!bookings?.length) {
    return (
      <div className="booking-table__empty">
        <span>🚗</span>
        <p>No bookings yet. <a href="/cars">Browse cars →</a></p>
      </div>
    );
  }

  return (
    <div className="booking-table-wrap">
      <table className="booking-table">
        <thead>
          <tr>
            <th>Booking ID</th>
            <th>Vehicle</th>
            <th>Pickup</th>
            <th>Drop</th>
            <th>Days</th>
            <th>Total</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map(b => {
            const meta = statusMeta[b.status] || statusMeta.completed;
            return (
              <tr key={b.id}>
                <td className="booking-table__id">{b.id}</td>
                <td>
                  <div className="booking-table__car">
                    <strong>{b.carName}</strong>
                    <span className="text-muted text-xs">{b.carType}</span>
                  </div>
                </td>
                <td>{b.pickupDate}</td>
                <td>{b.dropDate}</td>
                <td>{b.days}</td>
                <td className="booking-table__amount">₹{b.total.toLocaleString()}</td>
                <td>
                  <span className={`badge ${meta.cls}`}>{meta.label}</span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
