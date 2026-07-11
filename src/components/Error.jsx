const Error = ({ message }) => {
  return (
    <div
      style={{
        color: "red",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h2>{message}</h2>
    </div>
  );
};

export default Error;