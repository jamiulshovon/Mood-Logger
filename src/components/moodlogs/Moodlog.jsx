export const Moodlog = ({logs}) => {
  return (
    <div>
      <h2>Current Date:{new Date().toLocaleDateString("en-GB")}</h2>
      <h2>Heres the Logs:</h2>
      <ul>
        {logs.map((log , index)=>{
         return <li key={index}>{log.mood} at {log.time}</li>
        })}
      </ul>
    </div>
  )
}
