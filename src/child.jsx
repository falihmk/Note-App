
import { useState } from "react";
import './App.css'

function Form() {

    const [name, setName] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (name === "") {
            setError("Name is required");
        } else {
            setError("");
            alert("Form submitted successfully");
        }
    }

    return (
        <div className="container">
            <div className="main">
                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        className="input"
                        placeholder="Enter your name"
                        value={name}
                        style={{ color: "white", backgroundColor: "black" }}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <p>{error}</p>
                

                    <button type="submit" className="button" >Submit</button>
                    

                </form>
            </div>
        </div>
    );
}

export default Form;
