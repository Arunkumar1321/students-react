import StudentCard from "./students"
function StudentList(){
   var students=[
    {
        name:"Arun",
        age:25,
        course:"Java",
        Status:"Updated"
    },
     {
        name:"Meena",
        age:20,
        course:"MernStack",
        Status:"Updated"
    }
    ,
     {
        name:"Ravi",
        age:22,
        course:"Python",
        Status:"Pending"
    },
    {
        name:"Kannan",
        age:25,
        course:"Java",
        Status:"Completed"
    },
     {
        name:"Meena",
        age:20,
        course:"MernStack",
        Status:"Updated"
    }
    ,
     {
        name:"Ravi",
        age:22,
        course:"Python",
        Status:"Pending"
    },
    {
        name:"Sunder",
        age:25,
        course:"Java",
        Status:"Completed"
    },
     {
        name:"Meena",
        age:20,
        course:"MernStack",
        Status:"Updated"
    }
    ,
     {
        name:"Ravi",
        age:22,
        course:"Python",
        Status:"Pending"
    }
    ,
     {
        name:"George",
        age:20,
        course:"MernStack",
        Status:"Completed"
    }
    ,
     {
        name:"krishna",
        age:26,
        course:"Python",
        Status:"Pending"
    },
    {
        name:"Shakthi",
        age:22,
        course:"Python",
        Status:"Completed"
    }
    
   ]
   return (
    <div>
        <h1 style={{textAlign:"center",padding:"10px",backgroundColor:"red", margin:"10px", color:"white" }}>Students list</h1>
        <div className="list">
        {
            students.map(function(s)
        {
            return( <div className="card__list">
                
              
            <StudentCard key = {s.name} name={s.name} age={s.age}course={s.course} Status={s.Status}></StudentCard>
            </div>
            )
        })
        }

       </div>
    </div>
   )
}
export default StudentList