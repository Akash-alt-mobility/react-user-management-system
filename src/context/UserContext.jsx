import { createContext, useEffect, useState } from "react";
import { getUsers, searchUsers } from "../services/api";

export const UserContext = createContext();

const UserProvider = ({ children }) => {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {

    try {

      setLoading(true);
      setError("");

      const data = await getUsers();

      setUsers(data.users);

    } catch (err) {

      setError("Unable to fetch users");

    } finally {

      setLoading(false);

    }

  };

  const searchUser = async (query) => {

    try {

      if (query.trim() === "") {

        fetchUsers();
        return;

      }

      setLoading(true);

      const data = await searchUsers(query);

      setUsers(data.users);

    } catch (err) {

      setError("Search Failed");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchUsers();

  }, []);

  return (

    <UserContext.Provider

      value={{

        users,
        setUsers,

        loading,
        error,

        fetchUsers,
        searchUser,

      }}

    >

      {children}

    </UserContext.Provider>

  );

};

export default UserProvider;