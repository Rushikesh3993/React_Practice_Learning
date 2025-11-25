

const ArrayList = () => {

    const fruits = ["Mango","Grapes","Orange","Kivi","Banana"];
    const bike1 = ["Meteor 350", "Classic 350", "Meteor 650", "Harley Devidson", "DavidPutra"];
    const bike2 = ["Hunter 350", "Classic 650", "Bear 650", "Harley Devidson x440", "DavidPutra xPapa"];

    const combinedCars =  [...bike1, ...bike2]

    const studnets = [
        {id:1,name:"Rushikesh Mote",age: 22},
        {id:2,name:"Shree Ram",age: 100},
        {id:3,name:"Sanika Jadhav",age: 22},
        {id:4,name:"Kaustubh",age: 25},
        {id:5,name:"Siddharth Shinde",age: 22},
    ];
    return(
    <>

    <h1>Array List is here bro</h1>

    <div className="container">
        <h2>Fruit List</h2>
        <ul>
            {fruits.map((item,index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
        <hr/>
        <div className="row">
            <h2>Bikes List</h2>
            {combinedCars.map((list,index) => (
                <li key={index}>{list}</li>
            ))}

            <hr/>

            <h1>Arrays Of Object :</h1>
            {studnets.map((list) => (
                <div key={studnets.id} className="col-md-3 p-3 border my-2 rounded border-primary">
                     <h4>Name: {list.name}</h4>
                     <h4>Age: {list.age}</h4>
                </div>
            ))}
        </div>

    </div>
    </>

    );
};



export default ArrayList;