const LoginPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh]">
      <h1 className="text-2xl font-semibold mb-4">Login</h1>
      <form className="w-80 bg-white p-6 rounded shadow">
        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 border p-2 rounded"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Sign In
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
