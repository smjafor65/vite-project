import axios from 'axios';
import React, { useEffect ,useState} from 'react'

const RoleList = () => {

    const [roles, setRoles] = useState([]);

    useEffect(()=>{

        axios({
            method:"GET",
            url:"https://jsonplaceholder.typicode.com/users",
            data:{}
        })
        .then((res)=>{
            console.log(res.data);
            setRoles(res.data);

            
        })
        .catch((err)=>{
            console.log(err);
            
        })
        console.log("useEffect works");
        

    }, []);



  return (
    <>
    <table className="table table-striped table-bordered">
  <thead className="table-dark">
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Email</th>
      <th>Username</th>
    </tr>
  </thead>
  <tbody>
    {
        roles.map((role, i)=>(

        <tr key={i}>
        <td>{++i}</td>
        <td>{role.name}</td>
        <td>{role.email}</td>
        <td>{role.username}</td>
        
        

    </tr>
        ))
    }

    
  </tbody>
</table>


    
    
    </>
  )
}

export default RoleList