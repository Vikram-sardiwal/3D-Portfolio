
import React, { Suspense, useState } from "react";
import emailjs from "@emailjs/browser";
import { Canvas } from "@react-three/fiber";

import Fox from "../models/Fox";
import Loader from "../components/Loader";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [currentAnimation, setCurrentAnimation] = useState("idle");

  const [alert, setAlert] = useState({
    show: false,
    type: "",
    message: "",
  });

  const handleFocus = () => {
    if (!isLoading) {
      setCurrentAnimation("walk");
    }
  };

  const handleBlur = () => {
    if (!isLoading) {
      setCurrentAnimation("idle");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const serviceID = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceID || !templateID || !publicKey) {
      setAlert({
        show: true,
        type: "error",
        message: "EmailJS configuration missing. Please check your .env file.",
      });
      return;
    }

    setIsLoading(true);
    setAlert({ show: false, type: "", message: "" });
    setCurrentAnimation("hit");

    try {
      const templateParams = {
        form_name: form.name,
        from_name: form.name,
        from_email: form.email,
        to_name: "Vikram",
        to_email: "vikramsardiwal22@gmail.com",
        message: form.message,
        reply_to: form.email,
      };

      const response = await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        { publicKey: publicKey }
      );

      console.log("Email sent successfully:", response);

      setAlert({
        show: true,
        type: "success",
        message: "Message sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        message: "",
      });

      setCurrentAnimation("idle");
    } catch (error) {
      console.error("EmailJS Error:", error);

      setAlert({
        show: true,
        type: "error",
        message:
          error.text ||
          error.message ||
          "Failed to send message. Please try again.",
      });

      setCurrentAnimation("idle");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative flex flex-col lg:flex-row justify-center items-center min-h-screen w-full max-w-6xl mx-auto px-4 sm:px-6 gap-8 overflow-x-hidden">

      {/* Contact Form */}
      <div className="w-full lg:w-1/2 max-w-xl flex flex-col justify-center">

        <h1 className="head-text text-center">
          Get in Touch
        </h1>

        {/* Success / Error Alert */}
        {alert.show && (
          <div
            role="alert"
            className={`mt-5 mx-auto w-full p-4 rounded-lg font-semibold flex justify-between items-center gap-3 text-center ${
              alert.type === "success"
                ? "bg-green-100 text-green-800 border border-green-400"
                : "bg-red-100 text-red-800 border border-red-400"
            }`}
          >
            <span className="flex-1">{alert.message}</span>

            <button
              type="button"
              onClick={() =>
                setAlert({ show: false, type: "", message: "" })
              }
              className="font-bold text-lg"
              aria-label="Close alert"
            >
              ×
            </button>
          </div>
        )}

        <form
          className="w-full flex flex-col gap-7 mt-10"
          onSubmit={handleSubmit}
        >
          <label className="text-black-500 font-semibold">
            Name
            <input
              type="text"
              name="name"
              className="input"
              placeholder="John"
              required
              value={form.name}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-black-500 font-semibold">
            Email
            <input
              type="email"
              name="email"
              className="input"
              placeholder="john@gmail.com"
              required
              value={form.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <label className="text-black-500 font-semibold">
            Your Message
            <textarea
              name="message"
              rows={4}
              className="input"
              placeholder="Let me know how I can help you"
              required
              value={form.message}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </label>

          <button
            type="submit"
            className="btn"
            disabled={isLoading}
          >
            {isLoading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      {/* Fox 3D Model */}
      <div className="w-full lg:w-1/2 h-70 sm:h-87.5 lg:h-112.5 flex justify-center items-center overflow-hidden">

        <Canvas
          camera={{
            position: [0, 0, 5],
            fov: 50,
            near: 0.1,
            far: 1000,
          }}
        >
          <directionalLight
            intensity={2.5}
            position={[0, 0, 1]}
          />

          <ambientLight intensity={0.5} />

          <Suspense fallback={<Loader />}>
            <Fox
              currentAnimation={currentAnimation}
              position={[0, -1, 0]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={0.2}
            />
          </Suspense>
        </Canvas>
      </div>
    </section>
  );
}
