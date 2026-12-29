import React from 'react'

interface Props {
    dum: {
        id: number;
        title: string;
        userId: number
    }[];
    callback: (item: { id: number; title: string; userId: number }) => void;
    selectedColor: string;
    selectedId: number;
}

interface CardProps {
    dum: {
        id: number;
        title: string;
        userId: number
    }[];
    callback: (item: { id: number; title: string; userId: number }) => void;
    selectedColor: string;
    selectedId: number;
}

const ChildComponent: React.FC<Props> = ({ dum, callback, selectedColor, selectedId }) => {

    console.log('hello I am dum', dum);
    return (
        <div style={{ border: '1px solid red', padding: '20px', margin: '20px' }}>
            I am from child component.
            <br />
            <CardComponent dum={dum} callback={(item) => callback(item)} selectedColor={selectedColor} selectedId={selectedId} />
        </div>
    )
}

const CardComponent: React.FC<CardProps> = ({ dum, callback, selectedColor, selectedId }) => {
    const handleClick = (item: { id: number; title: string; userId: number }) => {
        console.log('clicked item', item);
        callback(item)
    };
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {dum.map((item) => (
                <div onClick={() => handleClick(item)} key={item.id} style={{ width: "300px", height: "200px", border: "1px solid #ccc", padding: "10px", marginTop: "10px", color: item.id === selectedId ? selectedColor : "black" }}>
                    <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                        title: {item.title}
                    </div>
                    <br />
                    <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                        userId: {item.userId}
                    </div>
                    <br />
                    <div style={{ fontWeight: "bold", marginBottom: "5px" }}>
                        id: {item.id}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ChildComponent