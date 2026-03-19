import React, { useState } from 'react'

function AverageState() {

    const [userName,useStateName]=useState("Vishnu mahor")
    const [userAge,useStateAge]=useState(24)
    const [userCity,useStateCity]=useState("Morena")
    const [userNumber,useStateNumber]=useState("6261XXXXXX")


      function ChangeData() {
        useStateName("Mohit Kumar")
        useStateCity("Jabalpur")
        useStateAge(16)
        useStateNumber("812312412")
    }
   console.log(userAge)
  return (
    <div>
         <div className="card">
      <h2>{userName}</h2>
      <p>Age: {userAge}</p>
      <p>City: {userCity}</p>
      <p>Phone: {userNumber}</p>

      <button onClick={() => ChangeData("Rahul")}>
        Change Name
      </button>
    </div>
    </div>
  )
}

export default AverageState
