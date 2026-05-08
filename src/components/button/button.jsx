import "./button.css"


const Button = (props) => {
  return (
    <>
      <button type={props.type} className={props.className} onClick={props.onClick} disabled={props.disabled} >{props.btncontent}</button>
    </>
  )
}

export default Button
