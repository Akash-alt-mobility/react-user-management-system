import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import UserForm from "../components/UserForm";
import { addUser } from "../services/api";
import { UserContext } from "../context/UserContext";

const AddUser = () => {

  const { setUsers } = useContext(UserContext);

  const navigate = useNavigate();

  const handleAddUser = async (formData) => {

    try {

      const response = await addUser(formData);

      const newUser = {
        ...formData,
        ...response,
      };

      setUsers((prevUsers) => [
        ...prevUsers,
        newUser,
      ]);

      toast.success("User Added Successfully");

      navigate("/");

    } catch (err) {

      toast.error("Failed to add user");

    }

  };

  return (
    <div style={{ padding: "20px" }}>

      <h1>Add User</h1>

      <UserForm
        onSubmit={handleAddUser}
        buttonText="Add User"
      />

    </div>
  );

};

export default AddUser;