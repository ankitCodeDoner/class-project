import { jwtDecode } from "jwt-decode";
import { useNavigate } from "react-router-dom";
import { baseUrl } from "../../services/baseurl";
import { useEffect, useState } from "react";
import Profile from "../profile/Profile";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  useEffect(() => {
    getUser();
  }, []);

  const getUser = async () => {
    try {
      const response = await baseUrl.get(
        "Auth/me",
        //   ,
        //   {
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //   },
        // }
      );
      console.log(response.data);
      setUser(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        {/* <div className="flex items-center gap-3 mt-4 md:mt-0">
          <div className="text-right">
            <p className="text-sm font-medium text-gray-700">
              {
                decode[
                  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
                ]
              }
            </p>
            <p className="text-xs text-gray-500">
              {
                decode[
                  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"
                ]
              }
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-semibold">
            A
          </div>
        </div> */}
        <Profile />
      </div>
      <div className="flex justify-end">
        <button
          onClick={logout}
          className="w-[100px] bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-medium transition"
        >
          Logout
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">1,245</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-sm text-gray-500">Active Sessions</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">312</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-sm text-gray-500">Revenue</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">₹78,540</h2>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <p className="text-sm text-gray-500">Pending Tasks</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">18</h2>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow p-6 mt-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Recent Activity
        </h3>

        <ul className="space-y-3 text-sm text-gray-600">
          <li>✅ User John logged in</li>
          <li>📦 New order created</li>
          <li>🔄 Password changed</li>
          <li>📝 Profile updated</li>
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
