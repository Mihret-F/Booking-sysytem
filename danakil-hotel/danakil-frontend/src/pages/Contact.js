import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle contact submission here
    alert('Message sent!');
  };

  return (
    <div>
      <h1>Contact Us</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input name="name" type="text" value={form.name} onChange={handleChange} required />
        </label>
        <label>
          Email:
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Message:
          <textarea name="message" value={form.message} onChange={handleChange} required />
        </label>
        <button type="submit">Send</button>
      </form>

      <div className="contact-info">
        <p>Phone: +251-911-XXXXXX</p>
        <p>Address: Danakil Hotel, Addis Ababa, Ethiopia</p>
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3978.283552257677!2d38.76361181529418!3d9.00540109345664!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b8548f3df1e9b%3A0x8b2e7e9d6a3bcdbd!2sAddis%20Ababa!5e0!3m2!1sen!2set!4v1688439826935!5m2!1sen!2set"
          width="100%"
          height="300"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Hotel Location"
        ></iframe>
      </div>
    </div>
  );
}
