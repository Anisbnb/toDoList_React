
let Button = ({text, handleButtonClick}) => {
  return (
    <button onClick={() => {handleButtonClick(text)}}>{text}</button>
  )
}
 export default Button