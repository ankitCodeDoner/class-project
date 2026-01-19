import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { baseUrl } from "../../services/baseurl";
import toast from "react-hot-toast";

const Login = () => {
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (values) => {
    try {
      const response = await baseUrl.post("login", values);
      console.log(response.data);
    } catch (error) {
      console.log(error);
      toast.error(
        error.message || "Login failed. Please check your credentials.",
      );
      setError(error.message || "Login failed. Please check your credentials.");
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl text-center">Login</h2>
        <label>Email</label>
        <input
          type="email"
          name="email"
          className="border p-2 w-full"
          {...register("email", {
            required: "Email is required",
          })}
        />
        <br />
        <label>Password</label>
        <input
          type="password"
          name="password"
          className="border p-2 w-full"
          {...register("password", {
            required: "Password is required",
          })}
        />
        <br />
        {error && <p className="text-red-500">{error}</p>}
        <button type="submit" className="bg-red-500 p-2 text-white w-full">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
