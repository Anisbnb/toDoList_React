
export const Input = ({ placeholder, set }) => {
  

  return (
    <input type="text" placeholder={placeholder} onChange={(e) => {set(e.target.value)}}/>
  )
}
