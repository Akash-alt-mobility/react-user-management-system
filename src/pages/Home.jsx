import { useContext, useEffect, useState } from "react";
import { deleteUser } from "../services/api";
import { UserContext } from "../context/UserContext";
import { toast } from "react-toastify";

import UserCard from "../components/UserCard";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import Error from "../components/Error";

const Home = () => {

  const {
    users,
    setUsers,
    loading,
    error,
    searchUser,
  } = useContext(UserContext);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce Effect
  useEffect(() => {

    const timer = setTimeout(() => {

      setDebouncedSearch(search);

    }, 500);

    return () => clearTimeout(timer);

  }, [search]);

  // Search Effect
  useEffect(() => {

    searchUser(debouncedSearch);

  }, [debouncedSearch]);

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {

      await deleteUser(id);

      setUsers((prevUsers) =>
        prevUsers.filter((user) => user.id !== id)
      );

      toast.success("User Deleted Successfully");

    } catch (err) {

      toast.error("Failed to delete user");

    }

  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <Error message={error} />;
  }

  return (
    <div style={{ padding: "20px" }}>

      <h1>Home</h1>

      <SearchBar    
        search={search}
        setSearch={setSearch}
      />

      {users.length > 0 ? (

        users.map((user) => (

          <UserCard
            key={user.id}
            user={user}
            onDelete={handleDelete}
          />

        ))

      ) : (

        <div
          style={{
            textAlign: "center",
            marginTop: "40px",
            color: "#666",
          }}
        >
          <h2>No users found</h2>
          <p>Try searching with a different name.</p>
        </div>

      )}

    </div>
  );
};

export default Home;