import FooterHeading from "./shared/FooterHeading"

const Footer = () => {
    return (
        <footer>
            <div className="container">
                <div className="footer-content">
                    <div className="footer-column">
                        <FooterHeading title={"Travel Scape"} key={1}/>
                        <p>Creating immersive travel experiences that connect you with the world in meaningful ways.</p>
                    </div>
                    <div className="footer-column">
                        <FooterHeading title={"Quick Links"} key={2}/>
                        <ul>
                            <li><a href="index.html">Home</a></li>
                            <li><a href="destinations.html">Destinations</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <FooterHeading title={"Contact Info"} key={3}/>
                        <ul>
                            <li>Email: info@travelscape.com</li>
                            <li>Phone: +1 (555) 123-4567</li>
                            <li>Address: 123 Adventure St, Travel City</li>
                        </ul>
                    </div>
                </div>
                <div className="copyright">
                    <p>&copy; {new Date().getFullYear()} TravelScape. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer 