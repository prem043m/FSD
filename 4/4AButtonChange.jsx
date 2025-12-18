import React, {useState} from 'react';

function Employee(){
    const[name, setName] = useState("Prem Kamble");
    const[address, setAddress] = useState("Pune");
    const[company, setCompany] = useState("SAP");

    const chnageDetails = () => {
        setName("Ajay Patil");
        setAddress("Mumbai");
    };
    
    return(
        <div>
            <h2>Employee Details</h2>

            <p><b>Name:</b> {name}</p>
            <p><b>Address:</b> {address}</p>
            <p><b>Company:</b> {company}</p>

            <button onclick= {chnageDetails}>
                Change
            </button>
        </div>
    );
}
export default Employee;