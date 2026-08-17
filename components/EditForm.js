"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EditForm({ profile }) {
    const router = useRouter();

    const [form, setForm] = useState({
        username: profile.username || "",
        fullname: profile.fullname || "",
        bio: profile.bio || "",
        profilepic: profile.profilepic || "",
        instagram: profile.instagram || "",
        youtube: profile.youtube || "",
        github: profile.github || "",
        linkedin: profile.linkedin || "",
        website: profile.website || "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // UPDATE PROFILE
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);

        try {
            const response = await fetch("/api/profile/update", {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...form,
                    originalUsername: profile.username,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert("Profile updated successfully!");

                router.push(`/${form.username.toLowerCase()}`);
                router.refresh();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("UPDATE ERROR:", error);
            alert("Server error!");
        } finally {
            setLoading(false);
        }
    };

    // DELETE PROFILE
    const handleDelete = async () => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete your profile?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            const response = await fetch("/api/profile/delete", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: form.username,
                }),
            });

            const data = await response.json();

            if (data.success) {
                alert("Profile deleted successfully!");

                router.push("/generate");
                router.refresh();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error("DELETE ERROR:", error);
            alert("Server error!");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">

            {/* Username */}
            <input
                type="text"
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Username"
                className="w-full border p-3 rounded-lg"
            />

            {/* Full Name */}
            <input
                type="text"
                name="fullname"
                value={form.fullname}
                onChange={handleChange}
                placeholder="Full Name"
                className="w-full border p-3 rounded-lg"
            />

            {/* Bio */}
            <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Bio"
                rows="3"
                className="w-full border p-3 rounded-lg"
            />

            {/* Profile Image */}
            <input
                type="text"
                name="profilepic"
                value={form.profilepic}
                onChange={handleChange}
                placeholder="Profile Image URL"
                className="w-full border p-3 rounded-lg"
            />

            {/* Instagram */}
            <input
                type="text"
                name="instagram"
                value={form.instagram}
                onChange={handleChange}
                placeholder="Instagram Link"
                className="w-full border p-3 rounded-lg"
            />

            {/* YouTube */}
            <input
                type="text"
                name="youtube"
                value={form.youtube}
                onChange={handleChange}
                placeholder="YouTube Link"
                className="w-full border p-3 rounded-lg"
            />

            {/* GitHub */}
            <input
                type="text"
                name="github"
                value={form.github}
                onChange={handleChange}
                placeholder="GitHub Link"
                className="w-full border p-3 rounded-lg"
            />

            {/* LinkedIn */}
            <input
                type="text"
                name="linkedin"
                value={form.linkedin}
                onChange={handleChange}
                placeholder="LinkedIn Link"
                className="w-full border p-3 rounded-lg"
            />

            {/* Website */}
            <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="Website Link"
                className="w-full border p-3 rounded-lg"
            />

            {/* Update Button */}
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 disabled:opacity-50"
            >
                {loading ? "Updating..." : "Update Profile"}
            </button>

            {/* Delete Button */}
            <button
                type="button"
                onClick={handleDelete}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700"
            >
                Delete Profile
            </button>

        </form>
    );
}