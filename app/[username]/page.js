import clientPromise from "@/lib/mongodb";

export default async function Profile({ params }) {
  const { username } = await params;

  const client = await clientPromise;
  const db = client.db("linktree");

  const profile = await db.collection("profiles").findOne({
    username: username.toLowerCase(),
  });

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#E9FF66]">
        <h1 className="text-3xl font-bold">
          Profile not found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E9FF66] py-10 px-4">
      <div className="max-w-xl mx-auto text-center">

        <img
          src={"/images/profile.png"}
          alt={profile.fullname || "Profile"}
          className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-white shadow-lg"
        />

        <h1 className="text-3xl font-extrabold mt-5 text-black">
          {profile.fullname}
        </h1>

        <p className="text-gray-700 mt-1">
          @{profile.username}
        </p>

        {profile.bio && (
          <p className="mt-4 text-black max-w-md mx-auto">
            {profile.bio}
          </p>
        )}

        <div className="space-y-4 mt-8">

          {profile.instagram && (
            <a
              href={profile.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-4 rounded-xl font-semibold shadow-md hover:scale-[1.02] transition"
            >
              Instagram
            </a>
          )}

          {profile.youtube && (
            <a
              href={profile.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-4 rounded-xl font-semibold shadow-md hover:scale-[1.02] transition"
            >
              YouTube
            </a>
          )}

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-4 rounded-xl font-semibold shadow-md hover:scale-[1.02] transition"
            >
              GitHub
            </a>
          )}

          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-4 rounded-xl font-semibold shadow-md hover:scale-[1.02] transition"
            >
              LinkedIn
            </a>
          )}

          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-white p-4 rounded-xl font-semibold shadow-md hover:scale-[1.02] transition"
            >
              Website
            </a>
          )}

        </div>

        <p className="mt-10 text-sm text-gray-700">
          Powered by Linktree Clone
        </p>

      </div>
    </div>
  );
}

