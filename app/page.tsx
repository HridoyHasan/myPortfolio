"use client";
import emailjs from "emailjs-com";
import { FormEvent, useRef, useState } from "react";
import BlogsPage from "./blog";
import ExperienceSection from "./experiences";
import ProjectSection from "./project";
import Skills from "./skills";

type Status = "idle" | "sending" | "sent" | "error";

export default function HomePage() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(
        "service_port321",
        "template_xlm0slq",
        form.current,
        "RcmpDDO1SJ9JdWrNZ"
      );
      form.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      <section
        id="home"
        className="min-h-screen flex items-center px-4 sm:px-8 md:px-20 pt-28 pb-16 bg-[#0a192f] text-white"
      >
        <div className="mx-auto w-full max-w-6xl flex flex-col-reverse items-center gap-10 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:flex-1">
            <p className="text-green-400 text-lg md:text-2xl mb-4 typing">
              Hi, my name is
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-4 typing2">
              Quazi Mahabubul Hasan
            </h1>
            <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-gray-400 mb-4">
              I test, break, and improve software across web and mobile
              platforms.
            </h2>
            <p className="text-gray-400 mb-6 max-w-2xl">
              As a QA Automation Engineer, I bridge the gap between code and
              confidence; occasionally write a little myself, just for fun.
            </p>
            <a
              href="/CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block px-6 py-3 sm:px-8 border border-green-400 rounded text-green-400 hover:bg-green-400 hover:text-[#0a192f] transition"
            >
              Check out my resume!
            </a>
          </div>
          <img
            src="/image.jpg"
            alt="Quazi Mahabubul Hasan"
            className="w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 lg:w-64 lg:h-64 shrink-0 rounded-full object-cover shadow-lg"
          />
        </div>
      </section>

      <section id="skills" className="py-16 md:py-20 bg-[#f3f5f7]">
        <Skills />
      </section>

      <section id="experience" className="py-16 md:py-20">
        <ExperienceSection />
      </section>

      <section id="projects" className="py-16 md:py-20 bg-[#f3f5f4]">
        <ProjectSection />
      </section>

      <section id="blogs" className="py-16 md:py-20">
        <BlogsPage />
      </section>

      <section id="contact" className="py-16 md:py-20">
        <div className="contact-container">
          <h2 className="contact-title">Contact</h2>

          <div className="contact-grid">
            {/* Left: Contact Details */}
            <div className="contact-details">
              <div className="contact-item">
                <a
                  href="https://github.com/HridoyHasan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-icon"
                >
                  <img src="/git.svg" alt="GitHub" className="w-8 h-8" />
                </a>
                <p>
                  <a
                    href="https://github.com/HridoyHasan"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-400"
                  >
                    Check Out My Code on GitHub
                  </a>
                </p>
              </div>

              <div className="contact-item">
                <a
                  href="https://www.linkedin.com/in/quazi-mahabubul-hasan-86713ba1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-icon"
                >
                  <img src="/linkedin.svg" alt="LinkedIn" className="w-8 h-8" />
                </a>
                <p>
                  <a
                    href="https://www.linkedin.com/in/quazi-mahabubul-hasan-86713ba1/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-400"
                  >
                    Let&apos;s Connect on LinkedIn
                  </a>
                </p>
              </div>

              <div className="contact-item">
                <a href="mailto:quazi.work@gmail.com" className="contact-icon">
                  <img src="/email.png" alt="Email" className="w-8 h-8" />
                </a>
                <p>
                  <a
                    href="mailto:quazi.work@gmail.com"
                    className="hover:text-gray-400"
                  >
                    quazi.work@gmail.com
                  </a>
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <form className="contact-form" ref={form} onSubmit={sendEmail}>
              <div className="form-group">
                <label className="form-label" htmlFor="client-name">
                  Your name
                </label>
                <input
                  id="client-name"
                  type="text"
                  className="form-input"
                  required
                  name="client-name"
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  Your email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  name="email"
                  className="form-input"
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">
                  Your message
                </label>
                <textarea
                  id="message"
                  className="form-input form-textarea"
                  required
                  name="message"
                ></textarea>
              </div>

              <button
                className="contact-button"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Sending..." : "Send"}
              </button>
              <p role="status" className="text-sm min-h-[1.25rem]">
                {status === "sent" && (
                  <span className="text-green-400">
                    Thanks! Your message has been sent.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-red-400">
                    Something went wrong. Please try again or email me
                    directly.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
