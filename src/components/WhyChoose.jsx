import MainTitle from "./shared/MainTitle"
import WhyChooseCard from "./shared/WhyChooseCard"

const WhyChoose = () => {
    return (
        <section className="features">
            <div className="container">
                <MainTitle title={"Why Choose TravelScape"}/>
                <div className="features-grid">
                    <WhyChooseCard icon={"🌍"} title={"Global Destinations"} desc={"Access to unique locations around the world that are off the beaten path."} key={1}/>
                    <WhyChooseCard icon={"🏨"} title={"Curated Stays"} desc={"Handpicked accommodations that offer authentic local experiences."} key={2}/>
                    <WhyChooseCard icon={"🚀"} title={"Immersive Experiences"} desc={"Go beyond tourism with activities that connect you to local culture."} key={3}/>
                </div>
            </div>
        </section>
    )
}

export default WhyChoose