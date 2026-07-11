import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUser } from "../services/api";

const UserDetails = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    const data = await getUser(id);
    setUser(data);
  };

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div 
    style={{
    width:"60%",
    background:"black",
    marginTop:"20px",
    color:"white",
    border:"none",
    padding:"12px",
    borderRadius:"8px",
    paddingLeft:"50px",
    fontSize:"16px"
    }}>
      <h1>User Details</h1>

      <h2>
        {user.firstName} {user.lastName}
      </h2>

      <p>Email: {user.email}</p>

      <p>Phone: {user.phone}</p>

      <p>Age: {user.age}</p>

      <p>Gender: {user.gender}</p>

      <p>City: {user.address.city}</p>
    </div>
  );
};

export default UserDetails;