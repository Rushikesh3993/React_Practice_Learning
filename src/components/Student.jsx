

const Student = (props) => {


    return(
        <>
        <div className="container">
            <h4>Name : {props.name}</h4>
            <h4>Age : {props.age}</h4>
            <h4>City : {props.city}</h4>
        </div>

        </>

    );
};

export default Student;