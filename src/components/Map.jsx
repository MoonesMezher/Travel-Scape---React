import MainTitle from "./shared/MainTitle"

const Map = () => {
    return (
        <section className="map-section">
            <div className="container">
                <MainTitle title={"Find Us Around the World"}/>
                <div className="map-container">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.9503398796587!2d-73.99104868459418!3d40.741177779329105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a3c1dc7b07%3A0x9c4b1e6a0b2b3b4c!2sGoogle!5e0!3m2!1sen!2sus!4v1234567890" 
                        style={{ border: 0 }}
                        allowFullScreen="" 
                        loading="lazy" 
                        title="Google Office Location">
                    </iframe>
                </div>
            </div>
        </section>
    )
}

export default Map