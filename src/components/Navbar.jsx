import {Link} from "react-router-dom"

const Navbar = ()=>{
    return (
        <nav
        style={{
            display:"flex",
            justifyContent:"space-between",
            alignItems:"center",
            color:"white",
            backgroundColor:"#2563eb",
            padding:"18px 40px",
            boxShadow:"0 2px 10px rgba(0,0,0,.2)"
        }}
        >
            <h2>User Management</h2>
            <div style={{display:"flex",gap:"20px"}}>
                <Link
                    style={{
                        color:"white",
                        textDecoration:"none",
                        fontWeight:"bold"
                    }}
                    to="/"
                    style={{color:"white",textDecoration:"none"}}
                >Home Page</Link>
                <Link
                    style={{
                        color:"white",
                        textDecoration:"none",
                        fontWeight:"bold"
                    }}
                    to="/add-user"
                    style={{color:"white",textDecoration:"none"}}
                >Add User</Link>
            </div>

        </nav>
    )
}
export default Navbar;