import React from 'react'

function ListKeys() {
    const colors = ['red', 'ff', ' yellow']
    return (
        <div className='p-5'>
            <h2> Colors list</h2>

            <ul>
                {colors.map((color, id) => (
                    <li key={id}>{color}</li>
                ))}
            </ul>

        </div>
    )
}

export default ListKeys