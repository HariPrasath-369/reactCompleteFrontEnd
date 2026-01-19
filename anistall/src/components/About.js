import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./login.css";

function About() {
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
    <div style={{backgroundColor:"#a5b3f5", display:"flex",justifyContent:"center",width:"100%",height:"100%"}}>
    
    <form ref={formRef} onSubmit={sendEmail} style={{
        textAlign:"center", 
        padding:"30px"

    }}>
        <p>Enter your name:</p>
        <label className="label" ></label> 
      <input className="input" placeholder="Name" required /><br />
      <p >Enter your Mail Id:</p>
              <label ></label> 

      <input className="input" placeholder="Email" required /><br />
      <p>Message here</p>
      <textarea className="textarea" placeholder="Message" required /><br />
      <button className="logbutton " type="submit">Send</button>

      {status && <p>{status}</p>}
    </form>
    </div>
    
  );
}

export default About;