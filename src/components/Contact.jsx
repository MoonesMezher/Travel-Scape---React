import Button from "./shared/Button";
import Input from "./shared/Input";
import MainTitle from "./shared/MainTitle";

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <MainTitle title={"Get in Touch"}/>
                <div className="contact-form">
                    <form>
                        <Input id={"name"} label={"Full Name"} placeholder={"Your Name"} type={"text"} key={1}/>
                        <Input id={"email"} label={"Email Address"} placeholder={"Your Email"} type={"email"} key={2}/>
                        <Input id={"subject"} label={"Subject"} placeholder={"Subject"} type={"text"} key={3}/>
                        <Input id={"message"} label={"Message"} placeholder={"Your Message"} isTextarea={true} key={4}/>
                        <Button isSubmit={true}/>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact