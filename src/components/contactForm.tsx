"use client";

import { CheckCircle, Send } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";

const ContactForm = () => {
  const { register, reset, handleSubmit } = useForm();

  const [result, setResult] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  const dataSubmit = async (data: any, event?: React.BaseSyntheticEvent) => {
    event?.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event?.target);

    formData.append("access_key", "d5ff3836-402a-42ef-8cc1-095558f3d584");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const result = await response.json();

    if (result.success) {
      setResult("success");
      event?.target.reset();
      setTimeout(() => setResult(""), 5000);
    }

    setIsLoading(false);
  };

  return (
    <form className="mt-5" onSubmit={handleSubmit(dataSubmit)}>
      <div className="flex flex-col md:flex-row gap-3 md:gap-6 my-3">
        <div className="w-full md:w-1/2">
          <input
            type="text"
            placeholder="First Name"
            disabled={isLoading}
            className="w-full text-lg px-4 py-1.5 rounded shadow-md outline-none"
            {...register("firstName", { required: true })}
          />
        </div>
        <div className="w-full md:w-1/2">
          <input
            type="text"
            placeholder="Last Name"
            disabled={isLoading}
            className="w-full text-lg px-4 py-1.5 rounded shadow-md outline-none"
            {...register("lastName", { required: true })}
          />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3 md:gap-6 my-3">
        <div className="w-full md:w-1/2">
          <input
            type="email"
            placeholder="E-mail"
            disabled={isLoading}
            className="w-full text-lg px-4 py-1.5 rounded shadow-md outline-none"
            {...register("email", { required: true })}
          />
        </div>
        <div className="w-full md:w-1/2">
          <input
            type="tel"
            placeholder="Contact No."
            disabled={isLoading}
            className="w-full text-lg px-4 py-1.5 rounded shadow-md outline-none"
            {...register("contactNo")}
          />
        </div>
      </div>

      <div className="my-3">
        <textarea
          className="w-full text-lg px-4 py-1.5 rounded shadow-md outline-none min-h-32"
          {...register("message")}
          placeholder="Write message here"
          disabled={isLoading}
        ></textarea>
      </div>

      <div className="flex items-center justify-end mt-6">
        {result === "success" && (
          <div className="mr-4 font-medium mx-auto font-ovo text-gray-100 py-2.5 px-4 rounded-md text-center w-74 text-lg bg-green">
            <div className="flex justify-center items-center">
              <span>Form Submitted Successfully</span>
              <CheckCircle className="ms-2" size={23} />
            </div>
          </div>
        )}
        <button
          type="submit"
          disabled={isLoading}
          className="bg-white flex items-center justify-center gap-2 rounded text-gray-700 hover:bg-green transition-all ease-linear py-2 px-3 font-medium uppercase shadow-md"
        >
          {isLoading ? "Sending..." : "Send Message"}
          <Send className="ms-1" size={17} />
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
