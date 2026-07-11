import { useState , useEffect} from "react";

const UserForm = ({
    onSubmit,
    buttonText,
    initialData
}) => {
  const [formData, setFormData] = useState(
  initialData || {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  }
);
useEffect(() => {

    if(initialData){

        setFormData(initialData);

    }

},[initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form 
    style={{
        background:"white",
        padding:"30px",
        borderRadius:"10px",
        maxWidth:"500px",
        margin:"30px auto",
        boxShadow:"0 2px 10px rgba(0,0,0,.1)"
    }}
    onSubmit={handleSubmit}>

      <input
      style={{
        width:"100%",
        padding:"12px",
        marginBottom:"18px",
        border:"1px solid #ddd",
        borderRadius:"8px"
      }}
        type="text"
        name="firstName"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
      />

      <br /><br />

      <input
      style={{
        width:"100%",
        padding:"12px",
        marginBottom:"18px",
        border:"1px solid #ddd",
        borderRadius:"8px"
      }}
        type="text"
        name="lastName"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
      />

      <br /><br />

      <input
      style={{
        width:"100%",
        padding:"12px",
        marginBottom:"18px",
        border:"1px solid #ddd",
        borderRadius:"8px"
      }}
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
      style={{
        width:"100%",
        padding:"12px",
        marginBottom:"18px",
        border:"1px solid #ddd",
        borderRadius:"8px"
      }}
        type="text"
        name="phone"
        placeholder="Phone"
        value={formData.phone}
        onChange={handleChange}
      />

      <br /><br />

      <button
      style={{
        width:"100%",
        background:"#2563eb",
        color:"white",
        border:"none",
        padding:"12px",
        borderRadius:"8px",
        fontSize:"16px"
    }}
      type="submit">
        {buttonText}
      </button>

    </form>
  );
};

export default UserForm;