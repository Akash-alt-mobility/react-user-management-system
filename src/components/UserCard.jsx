import { Link } from "react-router-dom";

const UserCard = ({ 
    user,
    onDelete
}) => {
  return (
    <div
      style={{
        background:"white",
        padding:"20px",
        borderRadius:"10px",
        boxShadow:"0 3px 10px rgba(0,0,0,.1)",
        marginBottom:"20px"
    }}
    >
      <h2
        style={{
            color:"#2563eb",
            marginBottom:"10px"
        }}
      >
        {user.firstName} {user.lastName}
      </h2>

      <p style={{marginBottom:"8px"}}>Email: {user.email}</p>

      <p style={{marginBottom:"8px"}}   >Phone: {user.phone}</p>

      <div style={{ display: "flex", gap: "10px", marginTop:"15px" }}>
        <Link to={`/user-details/${user.id}`}>
          <button style={{
            background:"#2563eb",
            color:"white",
            border:"none",
            padding:"8px 16px",
            borderRadius:"6px"
          }}
          >View</button>
        </Link>

        <Link to={`/edit-user/${user.id}`}>
        <button
        style={{
            background:"#16a34a",
            color:"white",
            border:"none",
            padding:"8px 16px",
            borderRadius:"6px"
          }}
        >Edit</button>
        </Link>

        <button
        style={{
            background:"#dc2626",
            color:"white",
            border:"none",
            padding:"8px 16px",
            borderRadius:"6px"
          }}
            onClick={()=> onDelete(user.id)}
        >Delete</button>
      </div>
    </div>
  );
};

export default UserCard;