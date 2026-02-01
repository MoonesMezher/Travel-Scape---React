const Button = ({ isSubmit = false }) => {
    return (
        <>
            {isSubmit?
            <button type="submit" className="btn">Send Message</button>
                :
            <a href="destinations.html" className="btn">Explore Destinations</a>
            }
        </>
    )
}

export default Button