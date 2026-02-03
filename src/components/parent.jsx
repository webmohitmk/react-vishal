import Child from "./child";

const Parent = () => {
    let name = 'vishal';
    let age = 20;
    return (
        <>

            <h1> This is parent component</h1>
            <Child name={name}  age={age} />

        </>

    )
}

export default Parent