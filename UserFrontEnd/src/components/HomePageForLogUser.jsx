import React, { useEffect } from "react";
import useUsrStore from "../../usrStore";
import { useNavigate } from "react-router-dom";

function HomePageForLogUser() {
  const count = useUsrStore((state) => state.count);
  const loggedInUser = useUsrStore((state) => state.loggedInUser);
  const logOutMethod = useUsrStore((state) => state.logOutMethod);
  const navigate = useNavigate();

  const logOutMeth = () => {
    logOutMethod();
    navigate("/");
  };

  const increCountBy1 = useUsrStore((state) => state.increCountBy1);
  return (
    <div>
      <h1>Welcome : {loggedInUser?.fullName}</h1>

      <h3>The Initial Value Of The Count : {loggedInUser?.count}</h3>

      <ul className="flex flex-row justify-around">
        <li>
          <button
            className="bg-green-700 text-white text-center p-2 m-2 rounded-full"
            onClick={increCountBy1}
          >
            +1
          </button>
        </li>
        <li>
          <button className="bg-red-700 text-white text-center p-2 m-2 rounded-full">
            -1
          </button>
        </li>
        <li>
          <button
            className="bg-red-700 text-white text-center p-2 m-2 rounded-full"
            onClick={logOutMeth}
          >
            LogOut
          </button>
        </li>
      </ul>
    </div>
  );
}

export default HomePageForLogUser;
