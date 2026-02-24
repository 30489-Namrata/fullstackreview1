import { useParams } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function PublicProfile() {
  const { userId } = useParams();
  const { users, certifications } =
    useContext(UserContext);

  const user = users.find(
    (u) => u.id == userId
  );

  if (!user)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1>User not found</h1>
      </div>
    );

  const userCerts = certifications.filter(
    (cert) =>
      cert.ownerId == userId &&
      cert.visibility === "public"
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 p-10">
      <div className="max-w-4xl mx-auto">

        {/* PROFILE HEADER */}
        <div className="bg-white p-8 rounded-3xl shadow-lg flex items-center gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-gray-200">
            {user.profilePic ? (
              <img
                src={user.profilePic}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-2xl font-bold">
                {user.name[0]}
              </div>
            )}
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              {user.name}
            </h1>
            <p className="text-gray-500">
              {user.role}
            </p>
          </div>
        </div>

        {/* PUBLIC CERTIFICATIONS */}
        <div className="mt-10 space-y-6">
          {userCerts.length === 0 && (
            <p>No public certifications.</p>
          )}

          {userCerts.map((cert, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow-md"
            >
              <h2 className="text-lg font-semibold">
                {cert.name}
              </h2>
              <p className="text-gray-500">
                Issued by {cert.issuer}
              </p>
              <p className="text-sm text-gray-400">
                Expiry: {cert.expiryDate}
              </p>
              <p className="text-sm text-gray-500 mt-2">
                👍 {cert.likes?.length || 0} Likes
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default PublicProfile;