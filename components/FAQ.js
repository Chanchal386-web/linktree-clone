"use client";

import { useState } from "react";

export default function FAQ() {
  const [open, setOpen] = useState(null);

  const faqs = [
    {
      question: "What is Linktree?",
      answer:
        "Linktree is a simple way to share multiple links from one personalized page. You can add your social profiles, websites, videos and other important links.",
    },
    {
      question: "Is Linktree free?",
      answer:
        "Yes. You can create a basic Linktree profile for free and start sharing your links immediately.",
    },
    {
      question: "Can I customize my profile?",
      answer:
        "Yes. You can customize your profile with your name, bio, links and different styles to create a page that represents you.",
    },
    {
      question: "Can I add social media links?",
      answer:
        "Yes. You can add Instagram, YouTube, GitHub, LinkedIn and your personal website to your profile.",
    },
    {
      question: "How do I create my Linktree?",
      answer:
        "Click the Get started button, enter your username and profile details, add your links and generate your personalized profile.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-green-700 font-bold uppercase tracking-wider">
            FAQ
          </p>

          <h2 className="text-5xl lg:text-6xl font-extrabold text-black mt-4">
            Questions?
          </h2>

          <p className="text-gray-600 text-lg mt-5">
            Everything you need to know about creating your Linktree.
          </p>

        </div>

        {/* FAQ List */}
        <div className="border-t-2 border-black">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="border-b-2 border-black"
            >

              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left py-6 gap-6"
              >

                <span className="text-xl md:text-2xl font-bold text-black">
                  {faq.question}
                </span>

                <span className="text-3xl font-light text-black shrink-0">
                  {open === index ? "−" : "+"}
                </span>

              </button>

              {open === index && (
                <div className="pb-6 pr-12">

                  <p className="text-gray-600 text-lg leading-relaxed">
                    {faq.answer}
                  </p>

                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}