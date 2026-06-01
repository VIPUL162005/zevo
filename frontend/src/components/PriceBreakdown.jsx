import './PriceBreakdown.css';

export default function PriceBreakdown({ car, days, addons, addonPrices, base, addonTotal, taxes, total }) {
  const addonMeta = {
    gps: 'GPS Navigation',
    insurance: 'Full Insurance',
    driver: 'Personal Driver',
    childSeat: 'Child Seat',
  };

  return (
    <div className="price-breakdown">
      <h4 className="price-breakdown__title">Price breakdown</h4>

      <div className="price-breakdown__rows">
        <div className="price-breakdown__row">
          <span>₹{car?.pricePerDay?.toLocaleString()} × {days} day{days !== 1 ? 's' : ''}</span>
          <span>₹{base?.toLocaleString()}</span>
        </div>

        {Object.entries(addons || {}).map(([key, val]) =>
          val ? (
            <div key={key} className="price-breakdown__row price-breakdown__row--addon">
              <span>{addonMeta[key]}</span>
              <span>₹{(addonPrices[key] * days).toLocaleString()}</span>
            </div>
          ) : null
        )}

        <div className="price-breakdown__row price-breakdown__row--tax">
          <span>GST (18%)</span>
          <span>₹{taxes?.toLocaleString()}</span>
        </div>
      </div>

      <div className="price-breakdown__divider" />

      <div className="price-breakdown__total">
        <span>Total</span>
        <span className="price-breakdown__total-amount">₹{total?.toLocaleString()}</span>
      </div>
    </div>
  );
}
