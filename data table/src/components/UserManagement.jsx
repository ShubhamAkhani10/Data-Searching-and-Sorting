import React, { useState } from 'react'

const UserManagement = () => {
    const [user,setUsers] = useState([
        {id:1,name:"Aarav Mehta",city:"Ahmedabad",age:26},
        {id:2,name:"Riya Shah",city:"Vadodara",age:22},
        {id:3,name:"Karan Desai",city:"Surat",age:24},
        {id:4,name:"Neha Joshi",city:"Rajkot",age:21},
        {id:5,name:"Dev Patel",city:"Gandhinagar",age:23},
        {id:6,name:"Ishita Trivedi",city:"Bhavnagar",age:20},
        {id:7,name:"Yash Modi",city:"Mehsana",age:25},
    ]);

    const [search,setSearch] = useState("");
    const [myCity,setMyCity] = useState("");

    const [sortField, setSortField] = useState("");
    const [sortOrder, setSortOrder] = useState("asc");

    // 🔽 Sorting
    const handleSort = (field) => {
        const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
        setSortField(field);
        setSortOrder(order);
    };

    // 🔥 REMOVE FUNCTION
    const handleDelete = (id) => {
        const updatedUsers = user.filter((u) => u.id !== id);
        setUsers(updatedUsers);
    };

    // 🔍 Filter
    const filterUsers = user.filter((u)=>{
        const matchSearch =  u.name.toLowerCase().includes(search.toLowerCase())
        const filterCity = myCity === "" ? true : u.city === myCity;
        return matchSearch && filterCity;
    });

    // 🔼 Sort
    const sortedUsers = [...filterUsers].sort((a, b) => {
        if (!sortField) return 0;

        if (a[sortField] < b[sortField]) return sortOrder === "asc" ? -1 : 1;
        if (a[sortField] > b[sortField]) return sortOrder === "asc" ? 1 : -1;
        return 0;
    });

    // 🔥 UNIQUE CITY LIST
    const uniqueCities = [...new Set(user.map(u => u.city))];

  return (
    <div>
        <input 
            type="text" 
            placeholder='Search profiles...' 
            value={search} 
            onChange={(e)=>setSearch(e.target.value)} 
        />
       
        <select value={myCity} onChange={(e)=>setMyCity(e.target.value)}>
            <option value="">All Locations</option>
            {
                uniqueCities.map((city, i)=>(
                    <option key={i} value={city}>{city}</option>
                ))
            }
        </select>

        <table border="1">
            <tr>
                <th onClick={()=>handleSort("id")}>ID ⬍</th>
                <th onClick={()=>handleSort("name")}>Full Name ⬍</th>
                <th onClick={()=>handleSort("city")}>Location ⬍</th>
                <th onClick={()=>handleSort("age")}>Age ⬍</th>
                <th>Action</th>
            </tr>

            {
                sortedUsers.map((u)=>(
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.city}</td>
                        <td>{u.age}</td>
                        <td>
                            <button onClick={()=>handleDelete(u.id)}>
                                Remove
                            </button>
                        </td>
                    </tr>
                ))
            }
        </table>
    </div>
  )
}

export default UserManagement