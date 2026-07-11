import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

import UserForm from "../components/UserForm";
import Loader from "../components/Loader";

import { getUser, updateUser } from "../services/api";
import { UserContext } from "../context/UserContext";

const EditUser = () => {

  const { id } = useParams();

  const navigate = useNavigate();

  const { setUsers } = useContext(UserContext);

  const [user, setUser] = useState(null);

  const fetchUser = async () => {

    try {

      const data = await getUser(id);

      setUser(data);

    } catch (err) {

      toast.error("Failed to fetch user");

    }

  };

  useEffect(() => {

    fetchUser();

  }, []);

  const handleUpdate = async (formData) => {

    try {

      const response = await updateUser(id, formData);

      const updatedUser = {

        ...formData,

        ...response,

      };

      setUsers((prevUsers) =>

        prevUsers.map((user) =>

          user.id === Number(id)

            ? updatedUser

            : user

        )

      );

      toast.success("User Updated Successfully");

      navigate("/");

    } catch (err) {

      toast.error("Failed to update user");

    }

  };

  if (!user) {

    return <Loader />;

  }

  return (

    <div style={{ padding: "20px" }}>

      <h1>Edit User</h1>

      <UserForm

        initialData={user}

        onSubmit={handleUpdate}

        buttonText="Update User"

      />

    </div>

  );

};

export default EditUser;