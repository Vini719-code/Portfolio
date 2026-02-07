// import { useState } from "react";
// import { useForm } from "react-hook-form";
// import { motion } from "framer-motion";
// import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck, FiX } from "react-icons/fi";
// import "./Contact.css";

// // Replace this with your Google Apps Script Web App URL
// const API_URL = 'https://script.google.com/macros/s/AKfycbw2JRtQ69RlMBa0mRH2RP7XttRrCOit9JBpyZ1r1q_ihBZp7bDPViEAs278GJdaEjv9/exec';

// const Contact = () => {
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [submitStatus, setSubmitStatus] = useState(null);
  
//   const { register, handleSubmit, reset, formState: { errors } } = useForm();

//   const onSubmit = async (data) => {
//     try {
//       setIsSubmitting(true);
//       console.log('Form data to submit:', data);
      
//       const response = await fetch(API_URL, {
//         method: 'POST',
//         mode: 'no-cors',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data)
//       });

//       console.log('Form submitted successfully');
//       setSubmitStatus('success');
//       reset();
//     } catch (error) {
//       console.error('Error submitting form:', error);
//       setSubmitStatus('error');
//     } finally {
//       setIsSubmitting(false);
//       setTimeout(() => setSubmitStatus(null), 5000);
//     }
//   };

//   return (
//     <section id="contact" className="contact-section">
//       <div className="contact-container">
//         <motion.div
//           className="contact-header"
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           <h2 className="section-title">Get In Touch</h2>
//           <p className="section-subtitle">
//             Have a project in mind or want to connect? I'd love to hear from you.
//           </p>
//         </motion.div>

//         <div className="contact-content">
//           <motion.div
//             className="contact-info"
//             initial={{ opacity: 0, x: -20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.2 }}
//           >
//             <div className="contact-item">
//               <div className="contact-icon">
//                 <FiMail />
//               </div>
//               <div>
//                 <h3>Email</h3>
//                 <a href="mailto:chouhanbanti24@gmail.com">
//                   chouhanbanti24@gmail.com
//                 </a>
//               </div>
//             </div>

//             <div className="contact-item">
//               <div className="contact-icon">
//                 <FiPhone />
//               </div>
//               <div>
//                 <h3>Phone</h3>
//                 <a href="tel:+916266871796">+91 6266871796</a>
//               </div>
//             </div>

//             <div className="contact-item">
//               <div className="contact-icon">
//                 <FiMapPin />
//               </div>
//               <div>
//                 <h3>Location</h3>
//                 <p>Indore, India</p>
//               </div>
//             </div>
//           </motion.div>

//           <motion.form
//             className="contact-form"
//             initial={{ opacity: 0, x: 20 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.6, delay: 0.4 }}
//             onSubmit={handleSubmit(onSubmit)}
//           >
//             {submitStatus === 'success' && (
//               <div className="form-message success">
//                 <FiCheck /> Message sent successfully!
//               </div>
//             )}
//             {submitStatus === 'error' && (
//               <div className="form-message error">
//                 <FiX /> Failed to send message. Please try again.
//               </div>
//             )}

//             <div className="form-group">
//               <label htmlFor="name">Your Name</label>
//               <input
//                 type="text"
//                 id="name"
//                 {...register("name", { 
//                   required: "Name is required",
//                   minLength: {
//                     value: 2,
//                     message: "Name must be at least 2 characters"
//                   }
//                 })}
//                 placeholder="John Doe"
//               />
//               {errors.name && <span className="error-message">{errors.name.message}</span>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="email">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 {...register("email", {
//                   required: "Email is required",
//                   pattern: {
//                     value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
//                     message: "Invalid email address"
//                   }
//                 })}
//                 placeholder="john@example.com"
//               />
//               {errors.email && <span className="error-message">{errors.email.message}</span>}
//             </div>

//             <div className="form-group">
//               <label htmlFor="message">Your Message</label>
//               <textarea
//                 id="message"
//                 rows="5"
//                 {...register("message", { 
//                   required: "Message is required",
//                   minLength: {
//                     value: 10,
//                     message: "Message must be at least 10 characters"
//                   }
//                 })}
//                 placeholder="How can I help you?"
//               ></textarea>
//               {errors.message && <span className="error-message">{errors.message.message}</span>}
//             </div>

//             <button 
//               type="submit" 
//               className="submit-btn"
//               disabled={isSubmitting}
//             >
//               {isSubmitting ? 'Sending...' : (
//                 <>
//                   <FiSend className="btn-icon" /> Send Message
//                 </>
//               )}
//             </button>
//           </motion.form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Contact;





import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiSend,
  FiCheck,
  FiX
} from "react-icons/fi";
import "./Contact.css";

// 🔴 Replace with your NEW Google Apps Script Web App URL
const API_URL =
  "https://script.google.com/macros/s/AKfycbxogwFc4fUyK1zi49jmeYLEf--E4EfJ5YwV-hihTgESCEi_WY7gETh44_Kl6ErKb0RE/exec";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setIsSubmitting(true);

      const response = await fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      // With no-cors, we can't read the response, so assume success
      setSubmitStatus("success");
      reset();
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind or want to connect? I'd love to hear from you.
          </p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="contact-item">
              <div className="contact-icon">
                <FiMail />
              </div>
              <div>
                <h3>Email</h3>
                <a href="mailto:chouhanbanti24@gmail.com">
                  chouhanbanti24@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FiPhone />
              </div>
              <div>
                <h3>Phone</h3>
                <a href="tel:+916266871796">+91 6266871796</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">
                <FiMapPin />
              </div>
              <div>
                <h3>Location</h3>
                <p>Indore, India</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            onSubmit={handleSubmit(onSubmit)}
          >
            {submitStatus === "success" && (
              <div className="form-message success">
                <FiCheck /> Message sent successfully!
              </div>
            )}

            {submitStatus === "error" && (
              <div className="form-message error">
                <FiX /> Failed to send message. Please try again.
              </div>
            )}

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                placeholder="John Doe"
                {...register("name", {
                  required: "Name is required",
                  minLength: {
                    value: 2,
                    message: "Name must be at least 2 characters"
                  }
                })}
              />
              {errors.name && (
                <span className="error-message">
                  {errors.name.message}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                placeholder="john@example.com"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value:
                      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email address"
                  }
                })}
              />
              {errors.email && (
                <span className="error-message">
                  {errors.email.message}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                rows="5"
                placeholder="How can I help you?"
                {...register("message", {
                  required: "Message is required",
                  minLength: {
                    value: 10,
                    message:
                      "Message must be at least 10 characters"
                  }
                })}
              />
              {errors.message && (
                <span className="error-message">
                  {errors.message.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                "Sending..."
              ) : (
                <>
                  <FiSend className="btn-icon" />
                  Send Message
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
