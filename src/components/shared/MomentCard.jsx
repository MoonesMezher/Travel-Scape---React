const MomentCard = ({ img, alt }) => {
    return (
        <div className="gallery-item">
            {/* Image placeholder - in a real site, you would use actual images */}
            <div style={{width: "100%", height: "100%", backgroundColor: "#2a9d8f", display: "flex", alignItems: "center", justifyContent: "center", color: "white"}}>
                <img src={img} alt={alt} />
            </div>
        </div>
    )
}

export default MomentCard