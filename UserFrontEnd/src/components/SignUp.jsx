import React from "react";
import { useForm } from "react-hook-form";
import NavBar from "./NavBar";
import useUsrStore from "../../usrStore";

function SignUp() {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const registerUsrInDb = useUsrStore((state) => state.registerUsrInDb);
  const onSubmit = (data) => {
    console.log(`FullName  : ${data.fullName}`);
    registerUsrInDb(data);
    reset();
  };

  return (
    <div className="mainDiv">
      <div className="navDiv">
        <NavBar />
      </div>

      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-2xl rounded-2xl p-8 w-[420px]">
          <h2 className="text-3xl font-semibold text-center mb-2 text-gray-700">
            Register User
          </h2>

          <form className="space-y-2" onSubmit={handleSubmit(onSubmit)}>
            {/* Full Name */}
            <div>
              <label className="dblock text-gray-600 font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter full name"
                className="w-full border border-gray-400 px-2 py-2 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                {...register("fullName", { required: true })}
              />
            </div>

            {/* Age */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Age
              </label>
              <input
                type="number"
                placeholder="Enter age"
                className="w-full border border-gray-400 px-2 py-2 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                {...register("age", { required: true })}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter email"
                className="w-full border border-gray-400 px-2 py-2 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                {...register("email", { required: true })}
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full border border-gray-400 px-2 py-2 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                {...register("passWord", { required: true })}
              />
            </div>

            {/* Button */}
            <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl text-lg transition">
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
