import clientPromise from "@/lib/mongodb";
import EditForm from "@/components/EditForm";

export default async function EditProfile({ params }) {
  const { username } = await params;

  const client = await clientPromise;
  const db = client.db("linktree");

  const profile = await db.collection("profiles").findOne({
    username: username.toLowerCase(),
  });

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-green-50">
        <h1 className="text-3xl font-bold">
          Profile not found
        </h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-green-50 py-10 px-4">

      <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8">

        <h1 className="text-3xl font-bold text-center mb-8">
          Edit Your Profile
        </h1>

        <EditForm
          profile={JSON.parse(JSON.stringify(profile))}
        />

      </div>

    </div>
  );
}