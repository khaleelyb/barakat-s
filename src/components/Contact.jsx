import React from 'react';
import { FaMapMarkerAlt, FaPhone } from 'react-icons/fa';

const Contact = () => {
  const address = '39 Korau Rd, Kano 700213, Kano';
  const phone = '0907 695 7618';
  const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(address)}`;

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-serif font-bold text-primary mb-4">Visit or Call Us</h2>
          <div className="w-24 h-1 bg-secondary mx-auto"></div>
        </div>
        <div className="flex flex-col lg:flex-row gap-10 items-center">
          <div className="lg:w-1/2 w-full text-center lg:text-left">
            <div className="mb-8 p-6 bg-background rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold font-serif text-primary mb-4 flex items-center justify-center lg:justify-start"><FaMapMarkerAlt className="text-secondary mr-3"/> Address</h3>
              <p className="text-text-light text-lg">{address}</p>
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline mt-2 inline-block">Get Directions</a>
            </div>
            <div className="p-6 bg-background rounded-lg shadow-sm">
              <h3 className="text-2xl font-bold font-serif text-primary mb-4 flex items-center justify-center lg:justify-start"><FaPhone className="text-secondary mr-3"/> Phone</h3>
              <p className="text-text-light text-lg">{phone}</p>
              <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-secondary hover:underline mt-2 inline-block">Call Us Now</a>
            </div>
          </div>
          <div className="lg:w-1/2 w-full h-80 lg:h-96 rounded-lg overflow-hidden shadow-lg">
             <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.013534571935!2d8.53787761529683!3d11.999676991518175!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x11ae81b9e28f7d99%3A0x6bfb1e7c5b6105c3!2s39%20Korau%20Rd%2C%20Kano%20700213%2C%20Kano!5e0!3m2!1sen!2sng!4v1678886400000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
