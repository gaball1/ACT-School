import { useState } from "react";
import { motion as Motion } from "framer-motion";
import toast from "react-hot-toast";
import Navbar from "../components/Layout/Navbar";
import { useAuth } from "../contexts/AuthContext";
import { pageTransition } from "../lib/motion";

const ProfilePage = () => {
  const { user, updateProfile, updateAvatar } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || "",
    class: user?.class || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const onProfileSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await updateProfile(form);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error?.message || "Profile update failed");
    } finally {
      setSaving(false);
    }
  };

  const onAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
        toast.error("Please upload jpeg, png, or webp");
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Image must be 2MB or smaller");
        return;
      }
      setUploading(true);
      await updateAvatar(file);
      toast.success("Avatar updated");
    } catch (error) {
      toast.error(error?.message || "Avatar update failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <Motion.div
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
      transition={pageTransition.transition}
      className="min-h-screen bg-slate-50 dark:bg-slate-950"
    >
      <Navbar />
      <div className="mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-2xl bg-white p-6 shadow-md dark:bg-slate-900 dark:shadow-slate-900/30">
          <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
            My Profile
          </h1>
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-primary-100 text-xl font-bold text-primary-700">
              {user?.avatarUrl ? (
                <img
                  src={user.avatarUrl}
                  alt={user?.name || "Avatar"}
                  className="h-full w-full object-cover"
                />
              ) : (
                (user?.name?.[0] || "?").toUpperCase()
              )}
            </div>
            <label className="cursor-pointer rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary-700">
              {uploading ? "Uploading..." : "Change photo"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={onAvatarChange}
                disabled={uploading}
              />
            </label>
          </div>

          <form onSubmit={onProfileSave} className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Full name"
              className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              required
            />
            <input
              type="text"
              value={form.class}
              onChange={(e) => setForm((prev) => ({ ...prev, class: e.target.value }))}
              placeholder="Class"
              className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
              placeholder="Phone"
              className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <textarea
              value={form.bio}
              onChange={(e) => setForm((prev) => ({ ...prev, bio: e.target.value }))}
              placeholder="Bio"
              rows={4}
              className="rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 md:col-span-2 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-primary-600 px-5 py-2.5 font-semibold text-white transition hover:bg-primary-700 disabled:opacity-60 md:col-span-2"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </form>
        </div>
      </div>
    </Motion.div>
  );
};

export default ProfilePage;
