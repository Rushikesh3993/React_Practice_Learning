
function Object_Example() {

    const user = {
        name: "Rushikesh",
        city: "Satara",
        Proffession: "Dot Net Developer"
    };

    const user2 = {
        name: "Rajesh",
        city: "Pune",
        Proffession: "Java Developer"
    };

    const employee = {
        name: "Prem",
        department: "IT",
        address: {
            city: "Pune",
            pincode: 415002

        }
    };

    const products = [{
        id: 101,
        name: "Laptop",
        price: 50000,
        specification: {
            ram: "8gb", storage: "512 SSD"
        }
    },
    {
        id: 102,
        name: "Mobile",
        price: 40000,
        specification: {
            ram: "16Gb", storage: "512 GB"
        }
    },
    {
        id: 103,
        name: "Tablet",
        price: 60000,
        specification: {
            ram: "16Gb", storage: "256 GB"
        }
    },
    {
        id: 104,
        name: "Camera",
        price: 80000,
        specification: {
            ram: "16Gb", storage: "256 GB"
        }
    },
    ];

    return (
        <div className="container">
            <h2>User Details :</h2>
            <p><b>Name: {user.name}</b></p>
            <p><b>City: {user.city}</b></p>
            <p><b>Proffession: {user.Proffession}</b></p>
            <hr />

            <div className="row">
                <h2>User second Details :</h2>
                <p><b>Name: {user2.name}</b></p>
                <p><b>City: {user2.city}</b></p>
                <p><b>Proffession: {user2.Proffession}</b></p>
            </div>

            <hr />
            <h2>Employee Details :</h2>
            <p><b>Name : </b>{employee.name}</p>
            <p><b>Deparment : </b>{employee.department}</p>
            <p><b>City : </b>{employee.address.city}</p>

            <hr />
            <h2>Product Details :</h2>
            {products.map((p) => (
                <div key={p.id} className="border p-3">
                    <p><b>Id :</b> {p.id}</p>
                    <p><b>Name :</b> {p.name}</p>
                    <p><b>Price :</b> {p.price}</p>
                    <p><b>Ram :</b> {p.specification.ram}</p>
                    <p><b>Storage :</b> {p.specification.storage}</p>
                </div>
            ))}
        </div>


    );
};

export default Object_Example;