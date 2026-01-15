import Image from "next/image";
import React from "react";

export default function Home() {
  return (
    <div className="bg-white dark:bg-black font-sans">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-20 bg-red-100">
        <h1 className="text-5xl font-bold text-red-700 mb-4">
          Patch Edit Hat Bar
        </h1>
        <p className="text-lg text-red-900 mb-6">
          Premium custom patch hats for every style
        </p>
        <button className="bg-red-700 text-white px-6 py-3 rounded-full hover:bg-red-800 transition">
          Book a Consultation
        </button>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white dark:bg-black">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Services</h2>
        <div className="flex flex-col md:flex-row justify-center items-start gap-8 px-6 md:px-20">
          <div className="flex-1 p-6 bg-red-50 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Custom Patches</h3>
            <p>Create unique designs for your hats with our expert patch-making service.</p>
          </div>
          <div className="flex-1 p-6 bg-red-50 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Hat Styling</h3>
            <p>We help you style your hat with the perfect patch placement and colors.</p>
          </div>
          <div className="flex-1 p-6 bg-red-50 rounded-lg shadow">
            <h3 className="text-xl font-bold mb-2">Group Orders</h3>
            <p>Order hats for teams, clubs, or events with bulk discounts and customization.</p>
          </div>
        </div>
      </section>

      {/* Shop Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <h2 className="text-3xl font-semibold text-center mb-12">Our Hats</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6 md:px-20">
          {/* Example Product 1 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <Image
              src="/hat1.jpg"
              alt="Custom Hat 1"
              width={300}
              height={300}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-bold mb-2">Classic Red Hat</h3>
            <p className="mb-4">$35.00</p>
            <button className="bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-800 transition">
              Buy Now
            </button>
          </div>

          {/* Example Product 2 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <Image
              src="/hat2.jpg"
              alt="Custom Hat 2"
              width={300}
              height={300}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-bold mb-2">Sport Patch Hat</h3>
            <p className="mb-4">$40.00</p>
            <button className="bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-800 transition">
              Buy Now
            </button>
          </div>

          {/* Example Product 3 */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow text-center">
            <Image
              src="/hat3.jpg"
              alt="Custom Hat 3"
              width={300}
              height={300}
              className="mx-auto mb-4 rounded-lg"
            />
            <h3 className="text-xl font-bold mb-2">Youth Patch Cap</h3>
            <p className="mb-4">$30.00</p>
            <button className="bg-red-700 text-white px-4 py-2 rounded-full hover:bg-red-800 transition">
              Buy Now
            </button>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20 bg-white dark:bg-black">
        <h2 className="text-3xl font-semibold text-center mb-8">Contact Us</h2>
        <form className="max-w-xl mx-auto flex flex-col gap-4 px-6">
          <input
            type="text"
            placeholder="Your Name"
            className="p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            className="p-3 border rounded-lg"
          ></textarea>
          <button
            type="submit"
            className="bg-red-700 text-white px-6 py-3 rounded-full hover:bg-red-800 transition"
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
