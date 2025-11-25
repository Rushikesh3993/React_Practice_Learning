

// const Function_Example = () => {

//     function getName(){
//         return "Rushikesh";
//     }

//     function getAddress(){
//         return "Pune";
//     }
//     return (
//         <>
//         <h1>This is my First Component</h1>
//         <h2>Hello My Name is {getName()}</h2>
//         <h3 style={{color:"blue"}}>Hello My Address is {getAddress()}</h3>
//         </>
//     );
// };

// export default Function_Example;



const Function_Example = () => {

    function getName(yourname){
        return yourname;
    }

    const name1 = "Sanika";
    const name2 = "Rushikesh";

    function getAddress(){
        return "Pune";
    }
    return (
        <>
        <h1>This is my First Component</h1>
        <h2>Hello My Name is {getName(name1)}</h2>
        <h2>Hello My Name is {getName(name2)}</h2>
        <h1>{getName(name1)} Maried with {getName(name2)}</h1>
        <h3 style={{color:"blue"}}>Hello My Address is {getAddress()}</h3>
        </>
    );
};

export default Function_Example;
