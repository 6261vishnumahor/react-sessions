import React from 'react'

function BestCart( data,changeInfo) {


  return (
    <div>
          <div>
              <p> My id :{ data.id}</p>
              <p> My Name :{data.name}</p>
              <p>My Age :{data.age}</p>
              <button onClick={() => { changeInfo({ ...data, name: "rohan" }) }}>change</button>
          </div>
    </div>
  )
}

export default BestCart
