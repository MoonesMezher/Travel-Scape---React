import Video from "../assets/videos/13156171_3840_2160_60fps.mp4";
import MainTitle from "./shared/MainTitle";

const Experince = () => {
    return (
        <section className="video-section">
            <div className="container">
                <MainTitle title={"Experience TravelScape"}/>
                <div className="video-container">
                    {/* Video placeholder - in a real site, you would embed a video here */}
                    <video autoPlay muted loop>
                        <source src={Video} type="video/mp4" />
                        <p>
                            Your Browser does not support video element.
                        </p>
                    </video>
                </div>
            </div>
        </section>
    )
}

export default Experince