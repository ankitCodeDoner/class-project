import React from "react";
import { useForm } from "react-hook-form";
import { signUp } from "../../services/userService";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await signUp(data);
      console.log(response);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h2 className="text-2xl font-semibold mb-4">Sign Up Page</h2>

        {/* First Name */}
        <label>First Name</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("firstName", { required: "First Name is required" })}
        />
        {errors.firstName && (
          <p className="text-red-600">{errors.firstName.message}</p>
        )}

        {/* Last Name */}
        <label>Last Name</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("lastName", { required: "Last Name is required" })}
        />
        {errors.lastName && (
          <p className="text-red-600">{errors.lastName.message}</p>
        )}

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          className="w-full border p-2 mb-1"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^\S+@\S+$/i,
              message: "Invalid email address",
            },
          })}
        />
        {errors.email && <p className="text-red-600">{errors.email.message}</p>}

        {/* Password */}
        <label>Password</label>
        <input
          type="password"
          className="w-full border p-2 mb-1"
          {...register("password", {
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Password must be at least 6 characters",
            },
          })}
        />
        {errors.password && (
          <p className="text-red-600">{errors.password.message}</p>
        )}

        {/* Street */}
        <label>Street</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("street", { required: "Street is required" })}
        />
        {errors.street && (
          <p className="text-red-600">{errors.street.message}</p>
        )}

        {/* City */}
        <label>City</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("city", { required: "City is required" })}
        />
        {errors.city && <p className="text-red-600">{errors.city.message}</p>}

        {/* State */}
        <label>State</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("state", { required: "State is required" })}
        />
        {errors.state && <p className="text-red-600">{errors.state.message}</p>}

        {/* Country */}
        <label>Country</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("country", { required: "Country is required" })}
        />
        {errors.country && (
          <p className="text-red-600">{errors.country.message}</p>
        )}

        {/* Pincode */}
        <label>Pincode</label>
        <input
          type="text"
          className="w-full border p-2 mb-1"
          {...register("pincode", {
            required: "Pincode is required",
            minLength: { value: 6, message: "Pincode must be 6 digits" },
            maxLength: { value: 6, message: "Pincode must be 6 digits" },
          })}
        />
        {errors.pincode && (
          <p className="text-red-600">{errors.pincode.message}</p>
        )}

        <button
          type="submit"
          className="w-full mt-4 bg-blue-600 text-white p-2 rounded"
        >
          Sign Up
        </button>
        <p>
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
