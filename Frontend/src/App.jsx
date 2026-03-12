import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import axios from "axios";
function App() {
  const [Jokes, setJokes] = useState([]);

  //   Her like As Soon As the Pages Loads i need to get all the
  useEffect(() => {
    axios
      .get("/api/jokes")
      .then((response) => {
        setJokes(response.data);
      })
      .catch((e) => {
        console.log(e);
      });
  },[]);

  return (
    <>
      <h1>O Capatain My Captain</h1>
      <p>Jones:{Jokes.length}</p>
     
      {
      Jokes.map((item) => (
        <div key={item.id}>
          <p>{item.title}</p>
          <p>{item.content}</p>
        </div>
      ))
      }
    </>
  );
}

export default App;
