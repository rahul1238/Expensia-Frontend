import React, { useEffect } from "react";
import ChildComponent from "./ChildComponent";

interface Props {
    name?: string;
    age?: number;
    mobile?: string;
}

const AppNew: React.FC<Props> = (props) => {

    const selectedColor = 'red';
    const [name, setName] = React.useState("");
    const [age, setAge] = React.useState(0);

    const [dummyObj, setDummyObj] = React.useState({
        id: 0,
        title: "",
        userId: 0,
    } as { id: number; title: string; userId: number });

    const [newObj, setNewObj] = React.useState([{
        id: 0,
        title: "",
        userId: 0,
    }]);

    const [select, setSelected] = React.useState({
        id: 0,
        title: "",
        userId: 0,
    });

    console.log(name);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e);
        console.log(e.target.value);
        setName(e.target.value);
    };

    const handleAgeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log(e);
        console.log(e.target.value);
        setAge(Number(e.target.value));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log(name, age);
    };

    const handleSelect = (item: { id: number; title: string; userId: number }) => {
        console.log('Selected item in AppNew:', item);
        setSelected(item);
    }

    useEffect(() => {
        console.log("AppNew component mounted");

        fetch("https://jsonplaceholder.typicode.com/todos/1")
            .then((response) => response.json())
            .then((json) =>
                setDummyObj(json));



        fetch("https://jsonplaceholder.typicode.com/posts")
            .then((response) => response.json())
            .then((json) =>
                setNewObj(json))


        return () => {
            console.log("AppNew component unmounted");
        };
    }, []);

    useEffect(() => {
        console.log("dummyObj updated:", dummyObj);
    }, [dummyObj]);

    //logic part
    return (
        <>
            <div>
                AppNew , {props.name} , {props.age}, {props.mobile}
            </div>
            <form onSubmit={handleSubmit}>
                <input
                    style={{ border: "1px solid #ccc" }}
                    type="text"
                    value={name}
                    placeholder="Enter name"
                    onChange={handleChange}
                />
                <br />
                <input
                    style={{ border: "1px solid #ccc" }}
                    type="number"
                    value={age}
                    placeholder="Enter age"
                    onChange={handleAgeChange}
                />
                <br />
                <button type="submit">
                    Submit
                </button>
                <br />
                <br />

                <div>Hello I am selected component, {select.title}</div>

                <ChildComponent dum={newObj} callback={(item) => handleSelect(item)} selectedColor={selectedColor} selectedId={select.id} />
            </form>
        </>
    );
};

export default AppNew;
