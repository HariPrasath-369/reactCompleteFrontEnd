import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const formRef = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_erm1l9c",
      "template_8rfsxok",
      formRef.current,
      "9Kar6mYU-LPN4cP4T"
    ).then(
      () => {
        setStatus("Message sent successfully!");
        formRef.current.reset();
      },
      () => {
        setStatus("Failed to send message.");
      }
    );
  };

  return (
    <form ref={formRef} onSubmit={sendEmail}>
        <label >Enter your name:</label> 
      <input name="from_name" placeholder="Name" required /><br />
              <label >Enter your mail:</label> 

      <input name="from_email" placeholder="Email" required /><br />
      <textarea name="message" placeholder="Message" required /><br />
      <button type="submit">Send</button>

      {status && <p>{status}</p>}
    </form>
    
  );
}

export default Contact;