import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, MessageCircle } from "lucide-react";

function Contact() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs.send(

      "service_oglxgrt", // coloque aqui
      "template_gk810da", // coloque aqui

      {
        name: form.name,
        email: form.email,
        message: form.message
      },

      "ftvQDEhB_5yoHdwY_" // coloque aqui

    )

    .then(() => {

      setStatus("✅ Message sent successfully!");

      setForm({
        name: "",
        email: "",
        message: ""
      });

    })

    .catch(() => {

      setStatus("❌ Failed to send message");

    });

  };

  return (

    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto">

      <h2 className="text-3xl font-bold text-center mb-10 text-cyan-400">
        Contact
      </h2>

      <form
        onSubmit={sendEmail}
        className="bg-slate-900 border border-cyan-500/20 rounded-xl p-8"
      >

        <input
          type="text"
          name="name"
          placeholder="Your name"
          value={form.name}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded bg-slate-800"
        />

        <input
          type="email"
          name="email"
          placeholder="Your email"
          value={form.email}
          onChange={handleChange}
          className="w-full mb-4 p-3 rounded bg-slate-800"
        />

        <textarea
          name="message"
          placeholder="Your message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          className="w-full mb-6 p-3 rounded bg-slate-800"
        />

        <div className="flex gap-4">

          <button
            type="submit"
            className="flex items-center gap-2 bg-cyan-500 text-black px-4 py-2 rounded"
          >
            <Send size={16} />
            Send
          </button>

          <a
            href="https://wa.me/55SEUNUMERO"
            target="_blank"
            className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded text-black"
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>

        </div>

        {status && (
          <p className="mt-4 text-sm text-gray-300">
            {status}
          </p>
        )}

      </form>

    </section>

  );

}

export default Contact;