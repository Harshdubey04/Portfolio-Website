import React,{useRef} from 'react';
import "./contact.css";
import Walmart from "../../assets/walmart.png";
import Microsoft from "../../assets/microsoft.png";
import Adobe from "../../assets/adobe.png";
import Facebook from "../../assets/facebook.png";
import FacebookIcon from "../../assets/facebook-icon.png";
import TwitterIcon from "../../assets/twitter.png";
import YoutubeIcon from "../../assets/youtube.png";
import InstagramIcon from "../../assets/instagram.png";
import emailjs from '@emailjs/browser';

const Contact = () => {
const form=useRef();  
const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_i7gg0ua', 'template_zi5p17a', form.current, {publicKey:'5bkBJcomdv9cIBm89',})
      .then(() => {
          console.log('SUCCESS!');
          e.target.reset();
          alert("Email Sent!")
        },
        (error) => {
          console.log('FAILED...', error.text);
        },
      );
  };

  return (
    <div>
      <section id="contactPage">
        <div id="clients">
            <h1 className="contactPageTitle">My Clients</h1>
            <p className="clientDesc">
                I have had the oppertunity to work with a diverse group of companies.
                Some of the notable companies I have worked with includes
            </p>
            <div className="clientImgs">
                <img src={Walmart} alt='Walmart' className="clientImg"/>
                <img src={Microsoft} alt="Microsoft" className="clientImg"/>
                <img src={Adobe} alt="Adobe" className="clientImg"/>
                <img src={Facebook} alt="Facebook" className="clientImg"/>
            </div>
        </div>
        <div id="contact">
            <h1 className="contactPageTitle">Contact Me</h1>
            <span className="contactDesc">Plese fill out the form below to discuss any work oppertunities.</span>

            <form className="contactForm" ref={form} onSubmit={sendEmail}>
                <input type="text" className="name" placeholder="Your Name" name='your_name'/>
                <input type="email" className="email" placeholder="Your Email" name='your_email'/>
                <textarea name="message" rows="5" placeholder="Your Message" className="msg"></textarea>
                <button type="submit" value="Send" className="submitBtn">Submit</button>
                <div className="links">
                    <a href="https://www.facebook.com/" target="_blank"><img className="link" src={FacebookIcon} alt="FacebookIcon"/></a>
                    <a href="https://x.com/" target="_blank"><img className="link" src={TwitterIcon} alt="TwitterIcon"/></a>
                    <a href="https://www.youtube.com/@ViratKohli-nr9fo" target="_blank"><img className="link" src={YoutubeIcon} alt="YoutubeIcon"/></a>
                    <a href="https://www.instagram.com//" target="_blank"><img className="link" src={InstagramIcon} alt="InstagramIcon"/></a>
                </div>
            </form>

        </div>
      </section>
    </div>
  )
}

export default Contact;
