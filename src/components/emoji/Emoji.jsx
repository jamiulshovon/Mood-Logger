export const Emoji = (props) => {
  return (
    <div>
        <h2 onClick={()=>props.upDateCount("Happy")}>Happy <span>😁</span></h2>
        <h2 onClick={()=>props.upDateCount("Sad")}>Sad <span>🙁</span></h2>
        <h2 onClick={()=>props.upDateCount("Joy")}>Joy <span>😎</span></h2>
    </div>
  )
}
