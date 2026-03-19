
import "./App.css"
import AverageState from "./AverageState"
import AdevanceState from "./AdevanceState"

export default function App() {
  // =====state less=============
  // function changName(){
  //    let userName="somjeet kumar"
  //   console.log("function excute hoga")
  //   console.log("function excute hoga",userName)
  // }

  // function changAge(age) {

  //   console.log("function excute hoga")
  //   console.log("function excute hoga", age)
  // }


  // let userName="Vishnu mahor"
  // return (
  //   <div>
  //     <p>Name:{userName}</p>
  //     <p>Name:{age}</p>
  //     {/* <button onClick={changName}> chang name</button> */}
  //     <button onClick={() => { changName() }}> change name</button>
  //     <button onClick={changAge(24)}> changAgeage</button>

  //   </div>

  // const [userName, setUserName] = useState("akash mahor")
  // const [userAge, setUserAge] = useState(23)



  return (

<div>
      {/* <p>User Name is:<b>{userName}</b> </p>
      <p>User Age is:<b>{userAge}</b> </p>
      <button onClick={() => {setUserName("Somjeet Kumar")
      }}>Change Name</button>
      <button onClick={() => {
        setUserAge(20)
      }}>Change Age</button> */}


      <AverageState/>
      <AdevanceState/>

</div>








  )
}







