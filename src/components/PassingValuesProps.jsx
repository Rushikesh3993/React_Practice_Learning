

const PassingNumberProps = ({ marks }) => {

    return (
        <>

            <h3>Your Marks : {marks}</h3>
        </>
    );
};

const PasssingBoolean = ({ isAdmin }) => {
    return (
        <>
            <h2>{isAdmin ? "WELCOME ADMIN" : "WELCOME USER"}</h2>
        </>
    );
};

const PassingObject = ({ info }) => {
    return (
        <>
     
            <p><b>Name : {info.name}</b></p>
            <p><b>Age : {info.age}</b></p>
            <p><b>City : {info.city}</b></p>
        </>
    );
};


const PassingArray = ({list}) => {
    return(
        <>
        <ul>
            {list.map((item,index) =>(
                <li key={index}>{item}</li>
            ))}
        </ul>

        </>
    );
};

const Passingimage = ({photo}) => {

    return(
        <>
        <img className="img-fluid" src={photo}   alt="Shotgun Image"></img>
        </>
    );
};


// export default PassingNumberProps;
export { PassingNumberProps, PasssingBoolean, PassingObject , PassingArray, Passingimage};