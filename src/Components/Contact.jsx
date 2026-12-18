import { useForm } from "react-hook-form";
import "../Styling/Contact.css";


const Contact = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    const email = data.email;
    const body = data.body;
    const subject = data.subject;
    const myEmail = "tandrea.burns9@gmail.com";

    const mailToLink = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + email + ", Message: " + body)}`;
    window.open(mailToLink, "_blank"); 
  };

  return (
    <main className="contact-container">
      <section className="border border-2 p-2 rounded-md form-container">
        <h2 className="text-2xl font-medium text-center">Contact Form</h2>
        <p className="text-lg text-center">If you're interested in my work, reach out below!</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email Field */}
          <label htmlFor="email">
            <p>Your Email</p>
            <input
              {...register("email", { required: "Email is required" })}
              type="email"
              id="email"
              placeholder="Enter your email here"
              aria-label="Email"
              required
            />
            {errors.email && <span className="error-text">{errors.email.message}</span>}
          </label>

          {/* Subject Field */}
          <label htmlFor="subject">
            <p>Subject</p>
            <input
              {...register("subject", { required: "Subject is required" })}
              type="text"
              id="subject"
              placeholder="Enter your subject here"
              aria-label="Subject"
              required
            />
            {errors.subject && <span className="error-text">{errors.subject.message}</span>}
          </label>

          {/* Body Field */}
          <label htmlFor="body">
            <p>Message</p>
            <textarea
              {...register("body", { required: "Message is required" })}
              id="body"
              placeholder="Enter your message here"
              aria-label="Message"
              required
            />
            {errors.body && <span className="error-text">{errors.body.message}</span>}
          </label>

          {/* Send Email Button - Positioned Below Body Field */}
          <div className="button-container">
            <button type="submit">Send Email</button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default Contact;
