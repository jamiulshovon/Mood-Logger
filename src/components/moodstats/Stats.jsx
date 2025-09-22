
export const Stats = (props) => {
  return (
    <div>
        <h2>Happy<span>😁</span>:{props.showCount.Happy}</h2>
        <h2>Sad<span>🙁</span>:{props.showCount.Sad}</h2>
        <h2>Joy<span>😎</span>:{props.showCount.Joy}</h2>
    </div>
  )
}
