'use client'
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "../styles/sendemail.css";

const Contact = () => {
  const form = useRef();
  const [isMessageSent, setIsMessageSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_th76hjw",
        "template_cuh3xqq",
        form.current,
        "peuidCD0e_ACzh3iE"
      )
      .then(
        (result) => {
          console.log(result.text);
          console.log("message sent");
          setIsMessageSent(true);
        },
        (error) => {
          console.log(error.text);
        }
      );
  };

  const resetForm = () => {
    setIsMessageSent(false);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-[#ccc] rounded-md shadow-md">
      {isMessageSent ? (
        <div>
          <p className="font-semibold bg-[white] p-4" style={{ color: "gray", borderRadius: "8px" }}>
            Message sent successfully!
          </p>
          <button
            onClick={resetForm}
            className="bg-[gray] text-[#ccc] py-2 px-4 rounded-md emailjs-button hover:bg-[#9D4D5D] mt-4"
          >
            Send a new message
          </button>
        </div>
      ) : (
        <form ref={form} onSubmit={sendEmail} className="flex flex-col space-y-4">
          <label className="text-lg font-semibold" style={{ color: "gray" }}>
            Name
          </label>
          <input
            type="text"
            name="user_name"
            className="border p-2 rounded-md try"
            style={{ fontFamily: "Nunito", fontWeight: "600", color: "#9D4D5D" }}
          />

          <label className="text-lg font-semibold" style={{ color: "gray" }}>
            Email
          </label>
          <input
            type="email"
            name="user_email"
            className="border p-2 rounded-md try"
            style={{ fontFamily: "Nunito", fontWeight: "600", color: "#9D4D5D" }}
          />

          <label className="text-lg font-semibold text-[gray]">Message</label>
          <textarea
            name="message"
            className="border p-2 rounded-md overflow-x-auto touch-scroll scroll-css try"
            style={{ fontFamily: "Nunito", fontWeight: "600", color: "#9D4D5D" }}
          ></textarea>

          <button
            type="submit"
            className="bg-[gray] text-[#ccc] py-2 px-4 rounded-md emailjs-button hover:bg-[#9D4D5D]"
          >
            Send
          </button>
        </form>
      )}
    </div>
  );
};

export default Contact;
