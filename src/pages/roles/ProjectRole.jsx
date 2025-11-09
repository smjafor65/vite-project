import axios from 'axios';
import React, { useEffect,useState } from 'react'

const ProjectRole = () => {
    const [proles, setProle] = useState([]);
    
    useEffect(()=>
        {
            axios({
                url:"http://192.168.88.250/project/admin/api/role", 
                method:"GET",
                data:{}

            })
            .then((res)=>{
                console.log(res.data);
                setProle(res.data.roles)
                
            })
            .catch((err)=>{
                console.log(err);
                
            })
        },[]);

  return (
    <>
    
    
    <table className="table table-striped table-bordered">
  <thead className="table-dark">
    <tr>
      <th>Index</th>
      <th>Name</th>
      <th>Create </th>
      <th>Update</th>
      
    </tr>
  </thead>
  <tbody>
{
    proles.map((prole,i)=>(
    <tr key={i}>
      <td>{++i}</td>
      <td>{prole.name}</td>
      <td>{prole.created_at}</td>
      <td>{prole.updated_at}</td>
     
    </tr> 
    ))
}
    
  </tbody>
</table>


    
    </>
  )
}

export default ProjectRole