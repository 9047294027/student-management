
function ConditionalCom(){

    return(
        <>
        <h1>This is from ConditionalCom</h1>
        
        {
          props.isLoggedIn ?
          (
            <div>Welcome Back!!!</div>
          )
          :
          (
            <div>Please Login</div>
          )
        }
        </>
    )
}
export default ConditionalCom