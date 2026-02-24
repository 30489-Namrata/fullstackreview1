import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";

function Profile() {
  const {
    currentUser,
    certifications,
    updateProfile,
    changePassword,
    updateCertification,
    deleteCertification,
  } = useContext(UserContext);

  const [editMode, setEditMode] = useState(false);
  const [newName, setNewName] = useState(currentUser?.name || "");
  const [newPassword, setNewPassword] = useState("");
  const [profilePic, setProfilePic] = useState(
    currentUser?.profilePic || null
  );

  if (!currentUser) return null;

  const userCerts = certifications.filter(
    (cert) => cert.ownerId === currentUser.id
  );

  const handleProfileUpdate = () => {
    updateProfile({ name: newName, profilePic });
    setEditMode(false);
  };

  const handlePasswordChange = () => {
    if (!newPassword) return;
    changePassword(newPassword);
    setNewPassword("");
    alert("Password updated");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setProfilePic(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-10">
      <div className="max-w-5xl mx-auto">

        {/* PROFILE HEADER */}
        <div className="bg-white rounded-3xl shadow-xl p-8 flex gap-8 items-center">

          <div className="w-28 h-28 rounded-full overflow-hidden bg-gray-200">
            {profilePic ? (
              <img
                src={profilePic}
                alt="profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex items-center justify-center h-full text-3xl font-bold">
                {currentUser.name[0]}
              </div>
            )}
          </div>

          <div className="flex-1">
            {editMode ? (
              <>
                <input
                  value={newName}
                  onChange={(e) =>
                    setNewName(e.target.value)
                  }
                  className="border p-2 rounded-xl"
                />

                <input
                  type="file"
                  onChange={handleFileChange}
                  className="block mt-2"
                />

                <button
                  onClick={handleProfileUpdate}
                  className="mt-3 px-4 py-2 bg-purple-500 text-white rounded-xl"
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <h1 className="text-3xl font-bold">
                  {currentUser.name}
                </h1>
                <p className="text-gray-500">
                  {currentUser.email}
                </p>
                <button
                  onClick={() => setEditMode(true)}
                  className="mt-3 text-purple-600"
                >
                  Edit Profile
                </button>
              </>
            )}
          </div>

        </div>

        {/* CHANGE PASSWORD */}
        <div className="bg-white p-6 rounded-2xl shadow-md mt-8">
          <h3 className="font-semibold mb-4">
            Change Password
          </h3>

          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) =>
              setNewPassword(e.target.value)
            }
            className="border p-2 rounded-xl mr-3"
          />

          <button
            onClick={handlePasswordChange}
            className="px-4 py-2 bg-orange-500 text-white rounded-xl"
          >
            Update
          </button>
        </div>

        {/* CERTIFICATIONS */}
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-6">
            Your Certifications
          </h2>

          <div className="space-y-6">
            {userCerts.map((cert, index) => (
              <CertificationCard
                key={index}
                cert={cert}
                index={index}
                updateCertification={updateCertification}
                deleteCertification={deleteCertification}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function CertificationCard({
  cert,
  index,
  updateCertification,
  deleteCertification,
}) {
  const [edit, setEdit] = useState(false);
  const [name, setName] = useState(cert.name);
  const [issuer, setIssuer] = useState(cert.issuer);

  const saveEdit = () => {
    updateCertification(index, {
      ...cert,
      name,
      issuer,
    });
    setEdit(false);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      {edit ? (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded-xl mr-2"
          />
          <input
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            className="border p-2 rounded-xl mr-2"
          />
          <button
            onClick={saveEdit}
            className="px-3 py-1 bg-green-500 text-white rounded-xl"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h3 className="text-lg font-semibold">
            {cert.name}
          </h3>
          <p className="text-gray-500">
            Issued by {cert.issuer}
          </p>
        </>
      )}

      <div className="flex gap-6 mt-3 text-sm text-gray-500">
        <span>👍 {cert.likes?.length || 0} likes</span>
        <span>💬 {cert.comments?.length || 0} comments</span>
      </div>

      <div className="mt-4 flex gap-4">
        <button
          onClick={() => setEdit(!edit)}
          className="text-blue-600"
        >
          Edit
        </button>

        <button
          onClick={() => deleteCertification(index)}
          className="text-red-600"
        >
          Delete
        </button>
      </div>

    </div>
  );
}

export default Profile;