

const Event_Example = () => {

    const showMessage = () =>{
        alert("Button Was Clicked");
    }

    const handleInput = (event) => {
        console.clear();
        console.log("Value : " + event.target.value);
    }

    const handleMouseOver = () => {
        console.log("Mouse is Hover on text");
    }
    
    const handleDoubleClick = () => {
        console.log("Double clicked is applied");
    }

    return (
        <>
            <div className="container">
                {/* here we not write class we have to use className */}
                <div className="row">
                    <button onClick={showMessage} className="col-md-2 btn btn-primary m-2">Fuck Here </button>
                    <button onClick={()=> alert("This is Inline Alert")} className="col-md-2 btn btn-success m-2">Ok Here </button>
                    <hr/>
                    
                    <label>Enter Name :</label>
                    <input type="text" onChange={handleInput} className="form-control"/>


                <p onMouseOver={handleMouseOver} onDoubleClick={handleDoubleClick}>Hover On text</p>
                </div>
            </div>

        </>
    );
};

export default Event_Example;