import { useEffect, useState } from "react";
import Pagetitle from "./components/Pagetitle";
import PasswordField from "./components/PasswordField";
import { PasswordContext } from "./context/PasswordContext";
import { LengthSlider } from "./components/LengthSlider";

const App = () => {

  const [password, setPassword] = useState("");
  const [length, setLength] = useState(19);

  return (
    <PasswordContext.Provider value ={{password,setPassword, length}}>
      <div className='bg-black mt-14 w-290 rounded-4xl ml-90 pb-30 flex flex-col items-center'>
        <Pagetitle></Pagetitle>
        <PasswordField></PasswordField>
        <LengthSlider length={length} setLength={setLength}/>
      </div>
    </PasswordContext.Provider>
  )
}

export default App