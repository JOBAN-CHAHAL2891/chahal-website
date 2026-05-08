import "./ContactForm.css";
import { useState } from "react";
import axios from "axios";
import Button from "../components/button/button";

const ContactForm = () => {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const { data } = await axios.post(
                "http://localhost:5000/api/messages",
                formData
            );

            console.log(data);

            alert("Message sent successfully");

            setFormData({
                name: "",
                email: "",
                message: "",
            });

        } catch (error) {

            console.log(error);

            alert("Something went wrong");

        }
    };

    return (
        <>
            <div className="CF_wrapper">
                <div className="CF_overlay"></div>
                <div className="CF_wholecontent">

                    <div className="CF_into_details">
                        <div className="name">
                            jobanpreet singh chahal
                        </div>

                        <div className="country">
                            india
                        </div>

                        <div className="address">
                            barnala , punjab
                        </div>

                        <div className="email">
                            jobanchahal2024@gmail.com
                        </div>
                    </div>

                    <div className="CF_form">

                        <form
                            className="contact_form"
                            onSubmit={handleSubmit}
                        >

                            <label htmlFor="name">
                                Name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                placeholder="Enter your name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <label htmlFor="email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <label htmlFor="message">
                                Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Write your message..."
                                value={formData.message}
                                onChange={handleChange}
                                required
                            ></textarea>

                            <Button type="submit" btncontent="Send Message" className="CP_button"/>
                                

                        </form>

                    </div>

                    <div className="CP_ending">
                        You can reach out through this form,
                        and I'll get back to you as soon as possible.
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactForm;