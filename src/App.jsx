import { useState } from "react";
import { Emoji } from "./components/emoji/Emoji";
import Header from "./components/header/header";
import { Moodlog } from "./components/moodlogs/Moodlog";
import { Stats } from "./components/moodstats/Stats";

const App = () => {

  const [count ,setCount]= useState({Happy:0 ,Sad:0, Joy:0});
  const [log, setLog]=useState([]);

  const handleSetCount =(mood)=>{
      setCount((prevObj)=>{
        const newState ={...prevObj}
        newState[mood]=newState[mood]+1;
        return newState;
      })
      const now =new Date().toLocaleString();
      setLog((prevObj)=>{
          return[ ...prevObj,{mood:mood,time:now} ] 
      })
  }

  return (
    <div>
        <Header/>
        <hr />
        <Emoji upDateCount={handleSetCount}/>
        <hr />
        <Stats showCount={count}/>
        <hr />
        <Moodlog logs={log}/>
    </div>
  )
}

export default App;