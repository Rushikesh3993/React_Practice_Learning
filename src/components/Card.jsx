const Card = ({ photo, title, content }) => {

    return (
        <>
            <div className="card" style={{ width: "18rem" }}>
                <img src={photo} alt="bike img" />
                <div className="card-body">
                    <h5 className="card-title text-danger">{title}</h5>
                    <hr/>
                    <p className="card-text">{content}</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </>
    );
};

export default Card;
