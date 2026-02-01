import Img1 from "../assets/images/erol-ahmed-mfEeaOfacTQ-unsplash.jpg"
import Img2 from "../assets/images/henning-witzel-ukvgqriuOgo-unsplash.jpg"
import Img3 from "../assets/images/kevin-young--icmOdYWXuQ-unsplash.jpg"
import Img4 from "../assets/images/konstantin-kleine-V1NVvXmO_dk-unsplash.jpg"
import MainTitle from "./shared/MainTitle"
import MomentCard from "./shared/MomentCard"

const Moments = () => {
    return (
        <section className="gallery">
            <div className="container">
                <MainTitle title={"Travel Moments"}/>
                <div className="gallery-grid">
                    <MomentCard img={Img1} alt={"1"} key={1}/>
                    <MomentCard img={Img2} alt={"2"} key={2}/>
                    <MomentCard img={Img3} alt={"3"} key={3}/>
                    <MomentCard img={Img4} alt={"4"} key={4}/>
                </div>
            </div>
        </section>
    )
}

export default Moments