function StudentCard( props)
{ 
    
    return(
      <div className="Card">
        <div className="containner">
        <h1>{props.name}</h1>
        <h1>{props.course}</h1>

        <h3>{props.age}</h3>
        
        <h3 style={{backgroundColor:"green",color:"white",padding:"10px",textAlign:"center"}}>{props.Status}</h3>
        
        </div>
        </div>
    
    
      
    )
}
export default StudentCard