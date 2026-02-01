const Input = ({ label, type = "", placeholder, id, isTextarea = false }) => {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>
            {!isTextarea
                ?<input type={type} id={id} className="form-control" placeholder={placeholder} />
                :<textarea id={id} className="form-control" placeholder={placeholder}></textarea>
            }
        </div>
    )
}

export default Input