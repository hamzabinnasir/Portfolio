import "./Contact.css"
import React, { useState, useRef, useEffect } from "react"
import Headline from "../../components/Headline/Headline"
import { gsap } from "gsap"


export default function Contact() {
    const [result, setResult] = useState("");
    const contactRef = useRef(null);
    const formRef = useRef(null);
    const infoRef = useRef(null);

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "b29ff959-e8d4-431f-b828-a8a67e6b6f38");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    useEffect(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: contactRef.current,
                start: "top 70%",
            }
        });

        tl.fromTo(formRef.current,
            { x: -50, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
        )
            .fromTo(infoRef.current,
                { x: 50, opacity: 0 },
                { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
                "-=0.8"
            );
    }, []);

    return (
        <div id="contactSection" ref={contactRef}>
            <Headline text={"Get"} subText={"In Touch"} />
            <div className="contactContainer">
                <form onSubmit={onSubmit} className="form left" ref={formRef}>
                    <div className="fields">
                        <div className="nameAndEmail">
                            <div className="inputGroup">
                                <input type="text" name="name" placeholder="Name" required />
                            </div>
                            <div className="inputGroup">
                                <input type="email" name="email" placeholder="Email" required />
                            </div>
                        </div>
                        <div className="inputGroup">
                            <textarea name="textarea" id="textarea" placeholder="Write your message..." required></textarea>
                        </div>
                    </div>
                    <button type="submit" id="sendBtn">Send Message</button>
                    <p className="result">{result}</p>
                </form>
                <div className="formContent right" ref={infoRef}>
                    <div className="detail">
                        <h4>Email</h4>
                        <p>myselfhamzanasir@gmail.com</p>
                    </div>
                    <div className="detail">
                        <h4>Phone</h4>
                        <p>+92 306 266 8181</p>
                    </div>
                    <div className="detail">
                        <h4>Address</h4>
                        <p>Faisalabad, Punjab, Pakistan</p>
                    </div>
                </div>
            </div>
        </div>
    )
}