
import React, { useState } from 'react';

import mobileImage from '../../images/mobile.png';
import emailImage from '../../images/mail.png';
import locationImage from '../../images/location.png';
import handShakeImage from '../../icon/icons8-handshake-48.png';

import emailjs from '@emailjs/browser';

const HireMe = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [confirmationVisible, setConfirmationVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // EmailJS Configuration
  const SERVICE_ID = 'service_wxrhj2d';
  const TEMPLATE_ID = 'template_rtx9u1s';
  const PUBLIC_KEY = 'oGCU2mz3HIGdXP8Wo';

  // Handle Input Changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Send Email
  const sendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setErrorMessage('');
    setConfirmationVisible(false);

    try {
      const response = await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: formData.name,
          from_company: formData.company,
          from_email: formData.email,
          from_phone: formData.phone,
          message: formData.message,
        },
        {
          publicKey: PUBLIC_KEY,
        }
      );

      console.log('Email sent successfully:', response);

      setConfirmationVisible(true);

      // Show success modal
      document.getElementById('my_modal')?.showModal();

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
      });

    } catch (error) {
      console.error('EmailJS Error:', error);

      setErrorMessage(
        error?.text || error?.message || 'Failed to send email. Please try again.'
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section
        id="contact"
        className="mt-10 w-11/12 lg:w-10/12 mx-auto"
      >
        <h1 className="font-bold text-center text-p2 mt-1 md:text-xl">
          HIRE Him
        </h1>

        <h1 className="font-bold text-center text-3xl md:text-3xl py-3">
          Let's Start A New Project
        </h1>

        <div className="mt-2 up-conatainer grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Contact Information */}
          <div className="contact-description flex flex-col gap-8">

            <div className="flex gap-4">
              <img
                src={mobileImage}
                className="w-12 h-14"
                alt="Mobile"
              />
              <div>
                <h3 className="text-xl">Give him a call</h3>
                <p>
                  +880-1966796110 <br />
                  +880-1577147931
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <img
                src={emailImage}
                className="w-12 h-14"
                alt="Email"
              />
              <div>
                <h3 className="text-xl">Send him an email</h3>
                <p>indro.cse.bu@gmail.com</p>
              </div>
            </div>

            <div className="flex gap-4">
              <img
                src={locationImage}
                className="w-12 h-14"
                alt="Location"
              />
              <div>
                <h3 className="text-xl">Location</h3>
                <p>Khulna, Bangladesh</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="contact">
              <div className="pb-6 flex gap-3 lg:gap-5">

                <a
                  href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=indro.cse.bu@gmail.com"
                  title="Email"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-solid fa-envelope text-5xl hover:text-primary"></i>
                </a>

                <a
                  href="https://github.com/indrojitmondal"
                  title="Github"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-github text-5xl hover:text-primary"></i>
                </a>

                <a
                  href="https://www.linkedin.com/in/indrojit-mondal-8a36b315a/"
                  title="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-linkedin text-5xl hover:text-primary"></i>
                </a>

                <a
                  href="https://meet.google.com/vzp-rcgn-mhe"
                  title="Google Meet"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-video text-5xl hover:text-primary"></i>
                </a>

                <a
                  href="https://wa.me/8801966796110"
                  title="WhatsApp"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-whatsapp text-5xl hover:text-primary"></i>
                </a>

              </div>

              <p className="text-justify">
                The best way to contact us is via{' '}
                <a
                  href="https://mail.google.com/mail/u/0/?view=cm&fs=1&to=indro.cse.bu@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-primary hover:underline"
                >
                  email
                </a>.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={sendEmail}
            className="input-container flex flex-col gap-5"
          >

            <div className="grid grid-cols-2 gap-4">

              <div className="form-control">
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                />
              </div>

              <div className="form-control">
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                />
              </div>

              <div className="form-control">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your Phone"
                  className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                />
              </div>

              <div className="form-control">
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Your Subject"
                  className="block w-full h-16 border border-p3 outline-none p-4 text-black"
                />
              </div>

            </div>

            <div className="form-control">
              <textarea
                required
                name="message"
                value={formData.message}
                onChange={handleChange}
                cols="30"
                rows="5"
                placeholder="Start Writing Message here"
                className="border w-full border-p3 outline-none p-4 text-black"
              />
            </div>

            {/* Error Message */}
            {errorMessage && (
              <p
                role="alert"
                className="px-4 py-3 border border-red-500 text-red-600"
              >
                {errorMessage}
              </p>
            )}

            {/* Success Message */}
            {confirmationVisible && (
              <p className="px-4 py-3 border border-green-500 text-green-600">
                Thank you for your message. It has been sent successfully.
              </p>
            )}

            {/* Submit Button */}
            <div className="form-control">
              <button
                type="submit"
                disabled={loading}
                className="block w-2/4 h-14 md:h-16 border border-primary bg-primary hover:text-primary hover:bg-white text-white outline-none p-2 md:text-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'SENDING...' : 'SEND'}
              </button>
            </div>

          </form>
        </div>

        {/* Success Modal */}
        <dialog id="my_modal" className="modal modal-middle">
          <div className="modal-box w-80">

            <img
              className="mx-auto"
              src={handShakeImage}
              alt="Handshake"
            />

            <h2 className="text-2xl font-bold text-center">
              Confirmation!
            </h2>

            <div className="text-center">
              <p>Thank you for your message.</p>

              <h3 className="text-lg font-semibold pt-3 pb-3">
                Successfully Sent!
              </h3>

              <form method="dialog">
                <button className="btn text-center">
                  Close
                </button>
              </form>
            </div>

          </div>
        </dialog>

      </section>
    </div>
  );
};

export default HireMe;
