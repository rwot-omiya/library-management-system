import { useState } from 'react';

const spaces = [
  { id: 'quiet-room', name: 'Quiet reading room', detail: 'Solo focus · 1 person' },
  { id: 'window-table', name: 'Window table', detail: 'Natural light · 1–2 people' },
  { id: 'study-suite', name: 'Study suite', detail: 'Collaborative work · up to 4 people' },
];

function SpaceBookingPage() {
  const [form, setForm] = useState({ space: spaces[0].id, date: '', startTime: '', endTime: '' });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    setSubmitted(false);
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="booking-page">
      <div className="booking-intro"><p className="hero-kicker">MAKE A LITTLE ROOM</p><h1>Book a space<br /><em>to think.</em></h1><p>Choose a corner of the library for your next reading session, study block, or quiet hour.</p></div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <h2>Space details</h2>
        <label>Space<select name="space" value={form.space} onChange={handleChange}>{spaces.map((space) => <option key={space.id} value={space.id}>{space.name} · {space.detail}</option>)}</select></label>
        <div className="form-grid"><label>Date<input name="date" type="date" value={form.date} onChange={handleChange} required /></label><label>Start time<input name="startTime" type="time" value={form.startTime} onChange={handleChange} required /></label><label>End time<input name="endTime" type="time" value={form.endTime} onChange={handleChange} required /></label></div>
        <button className="primary-button form-submit" type="submit">Request this space</button>
        {submitted && <p className="success-message" role="status">Your space request is noted. We’ll confirm the reservation shortly.</p>}
      </form>
    </section>
  );
}

export default SpaceBookingPage;
