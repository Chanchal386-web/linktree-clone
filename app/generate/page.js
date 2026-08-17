"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Generate() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: "",
    fullname: "",
    bio: "",
    profilepic: "",
    instagram: "",
    youtube: "",
    github: "",
    linkedin: "",
    website: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      console.log("API Response:", data);

      if (data.success) {
        const username = form.username.trim().toLowerCase();

        router.push(`/${username}`);
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error("Error:", error);
      alert("Server error!");
    }
  };

  return (
    <div className="min-h-screen bg-green-50 flex items-center justify-center py-10">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-8">
          Create Your Linktree
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={(e) =>
              setForm({ ...form, username: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="fullname"
            placeholder="Full Name"
            value={form.fullname}
            onChange={(e) =>
              setForm({ ...form, fullname: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <textarea
            name="bio"
            placeholder="Bio"
            rows="3"
            value={form.bio}
            onChange={(e) =>
              setForm({ ...form, bio: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          ></textarea>

          <input
            type="text"
            name="profilepic"
            placeholder="Profile Image URL"
            value={form.profilepic}
            onChange={(e) =>
              setForm({ ...form, profilepic: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="instagram"
            placeholder="Instagram Link"
            value={form.instagram}
            onChange={(e) =>
              setForm({ ...form, instagram: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="youtube"
            placeholder="YouTube Link"
            value={form.youtube}
            onChange={(e) =>
              setForm({ ...form, youtube: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="github"
            placeholder="GitHub Link"
            value={form.github}
            onChange={(e) =>
              setForm({ ...form, github: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="linkedin"
            placeholder="LinkedIn Link"
            value={form.linkedin}
            onChange={(e) =>
              setForm({ ...form, linkedin: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            name="website"
            placeholder="Website Link"
            value={form.website}
            onChange={(e) =>
              setForm({ ...form, website: e.target.value })
            }
            className="w-full border p-3 rounded-lg"
          />

          <button
            type="submit"
            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800"
          >
            Generate Linktree
          </button>

        </form>
      </div>
    </div>
  );
}
