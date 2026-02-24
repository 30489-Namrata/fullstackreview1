import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { Link } from "react-router-dom";

function Feed() {
  const {
    certifications,
    users,
    setCertifications,
    currentUser,
  } = useContext(UserContext);

  const getUserById = (id) =>
    users.find((u) => u.id === id);

  const handleLike = (certIndex) => {
    if (!currentUser) {
      alert("Login to like");
      return;
    }

    const updated = certifications.map((cert, index) => {
      if (index !== certIndex) return cert;

      const alreadyLiked =
        cert.likes?.includes(currentUser.id);

      return {
        ...cert,
        likes: alreadyLiked
          ? cert.likes.filter(
              (id) => id !== currentUser.id
            )
          : [...(cert.likes || []), currentUser.id],
      };
    });

    setCertifications(updated);
  };

  const handleComment = (certIndex, text) => {
    if (!currentUser) {
      alert("Login to comment");
      return;
    }

    const updated = certifications.map((cert, index) => {
      if (index !== certIndex) return cert;

      return {
        ...cert,
        comments: [
          ...(cert.comments || []),
          {
            userId: currentUser.id,
            text,
          },
        ],
      };
    });

    setCertifications(updated);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-10">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-10">
        Certification Feed
      </h1>

      <div className="max-w-4xl mx-auto space-y-8">
        {certifications.map((cert, index) => {
          if (cert.visibility !== "public") return null;

          const owner = getUserById(cert.ownerId);
          if (!owner) return null;

          const liked =
            currentUser &&
            cert.likes?.includes(currentUser.id);

          return (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition"
            >
              {/* USER HEADER */}
              <Link
                to={`/profile/${owner.id}`}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full overflow-hidden bg-gray-200">
                  {owner.profilePic ? (
                    <img
                      src={owner.profilePic}
                      alt="profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full font-bold">
                      {owner.name[0]}
                    </div>
                  )}
                </div>

                <span className="font-semibold text-purple-600 hover:underline">
                  {owner.name}
                </span>
              </Link>

              {/* CERT INFO */}
              <h2 className="text-xl font-bold mt-4 text-gray-800">
                {cert.name}
              </h2>

              <p className="text-gray-500 mt-1">
                Issued by {cert.issuer}
              </p>

              <p className="text-sm text-gray-400 mt-2">
                Expiry: {cert.expiryDate}
              </p>

              {/* FILE PREVIEW */}
              {cert.file && (
                <div className="mt-6 overflow-x-auto">
                  {cert.file.type.includes("image") && (
                    <img
                      src={cert.file.data}
                      alt="certificate"
                      className="rounded-2xl max-h-96 object-contain"
                    />
                  )}

                  {cert.file.type.includes("pdf") && (
                    <iframe
                      src={cert.file.data}
                      className="w-full h-[400px] rounded-xl"
                      title="PDF Preview"
                    />
                  )}
                </div>
              )}

              {/* LIKE SECTION */}
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={() => handleLike(index)}
                  className={`font-medium ${
                    liked
                      ? "text-pink-600"
                      : "text-gray-500"
                  }`}
                >
                  {liked ? "💖 Liked" : "❤️ Like"}
                </button>

                <span className="text-gray-600">
                  {(cert.likes || []).length} likes
                </span>
              </div>

              {/* COMMENTS */}
              <div className="mt-6">
                <h3 className="font-semibold text-gray-700">
                  Comments
                </h3>

                <div className="mt-2 space-y-2">
                  {(cert.comments || []).length === 0 && (
                    <p className="text-sm text-gray-400">
                      No comments yet.
                    </p>
                  )}

                  {(cert.comments || []).map((c, i) => {
                    const commentUser = getUserById(
                      c.userId
                    );

                    return (
                      <div
                        key={i}
                        className="bg-gray-100 p-3 rounded-xl text-sm"
                      >
                        <span className="font-semibold text-purple-600">
                          {commentUser?.name}
                        </span>
                        <p>{c.text}</p>
                      </div>
                    );
                  })}
                </div>

                <CommentInput
                  onSubmit={(text) =>
                    handleComment(index, text)
                  }
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CommentInput({ onSubmit }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    onSubmit(text);
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-3 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a comment..."
        className="flex-1 p-2 border rounded-xl"
      />
      <button
        type="submit"
        className="px-4 bg-purple-500 text-white rounded-xl hover:bg-purple-600 transition"
      >
        Post
      </button>
    </form>
  );
}

export default Feed;