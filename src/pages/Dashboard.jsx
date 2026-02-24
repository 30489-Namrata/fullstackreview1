import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Dashboard() {
  const navigate = useNavigate();

  const {
  currentUser,
  certifications,
  deleteCertification,
  requestRenewal
} = useContext(UserContext);

  if (!currentUser) return null;

  // ✅ FILTER ONLY LOGGED-IN USER CERTIFICATIONS
  const userCerts = certifications.filter(
    (cert) => cert.ownerId === currentUser.id
  );

  const today = new Date();

  const expired = userCerts.filter(
    (cert) => new Date(cert.expiryDate) < today
  );

  const expiringSoon = userCerts.filter((cert) => {
    const expiry = new Date(cert.expiryDate);
    const diff =
      (expiry - today) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 30;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-yellow-50 flex">

      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 p-6 hidden md:block shadow-sm">
        <h2 className="text-xl font-bold mb-10 text-pink-500">
          Dashboard
        </h2>

        <nav className="flex flex-col gap-4 text-gray-600 text-sm font-medium">
          <button className="hover:text-pink-500 transition text-left">
            Overview
          </button>

          <button
            onClick={() => navigate("/add-certification")}
            className="hover:text-orange-500 transition text-left"
          >
            Add Certification
          </button>

          <button
            onClick={() => navigate("/profile")}
            className="hover:text-green-500 transition text-left"
          >
            Profile
          </button>
        </nav>
      </aside>

      {/* Main */}
      <main className="flex-1 p-10">

        <h1 className="text-3xl font-bold mb-6 text-gray-800">
          Overview
        </h1>

        {/* Admin Banner */}
        {currentUser.role === "admin" && (
          <div className="mb-6 p-4 bg-purple-100 text-purple-700 rounded-xl">
            Admin Panel Access Enabled
          </div>
        )}

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500 text-sm">Total Certifications</h3>
            <p className="text-3xl font-bold mt-2 text-pink-500">
              {userCerts.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500 text-sm">Expiring Soon</h3>
            <p className="text-3xl font-bold mt-2 text-blue-500">
              {expiringSoon.length}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-gray-500 text-sm">Expired</h3>
            <p className="text-3xl font-bold mt-2 text-red-500">
              {expired.length}
            </p>
          </div>

        </div>

        {/* Table */}
        <div className="mt-14 bg-white rounded-2xl shadow-md p-8">

          <h2 className="text-lg font-semibold mb-6 text-gray-800">
            Your Certifications
          </h2>

          {userCerts.length === 0 ? (
            <p className="text-gray-500">
              No certifications added yet.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="py-3">Certification</th>
                  <th>Issuer</th>
                  <th>Expiry</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {userCerts.map((cert, index) => {
                  const expiry = new Date(cert.expiryDate);
                  const diff =
                    (expiry - today) /
                    (1000 * 60 * 60 * 24);

                  let status = "Active";
                  let color = "text-green-500";

                  if (expiry < today) {
                    status = "Expired";
                    color = "text-red-500";
                  } else if (diff <= 30) {
                    status = "Expiring Soon";
                    color = "text-blue-500";
                  }

                  return (
                    <tr
                      key={index}
                      className="hover:bg-pink-50 transition"
                    >
                      <td className="py-4">{cert.name}</td>
                      <td>{cert.issuer}</td>
                      <td>{cert.expiryDate}</td>
                      <td className={`${color} font-medium`}>
                        {status}
                      </td>
                      <td className="py-4 space-y-1">

                        {/* Renewal Status Display */}
                        {cert.renewalStatus === "pending" && (
                          <div className="text-yellow-600 font-medium">
                            🕒 Renewal Request Sent
                          </div>
                        )}

                        {cert.renewalStatus === "approved" && (
                          <div className="text-green-600 font-medium">
                            ✅ Renewal Approved
                          </div>
                        )}

                        {cert.renewalStatus === "rejected" && (
                          <div className="text-red-600 font-medium">
                            ❌ Renewal Rejected
                          </div>
                        )}

                        {/* Request Button (only if no request yet) */}
                        {!cert.renewalStatus || cert.renewalStatus === "none" ? (
                          <button
                            onClick={() => {
                              requestRenewal(cert.id);
                              alert("Renewal request sent to admin");
                            }}
                            className="text-blue-600 hover:underline"
                          >
                            Request Renewal
                          </button>
                        ) : null}

                        {/* Delete Button */}
                        <button
                          onClick={() => deleteCertification(cert.id)}
                          className="text-red-500 hover:underline block"
                        >
                          Delete
                        </button>

                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

        </div>

      </main>
    </div>
  );
}

export default Dashboard;