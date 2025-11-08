import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import Footer from "../components/Footer";
import { Button } from "../components/ui/Button";
import { fetchMe, updateProfile } from "../lib/profile.api";


const ProfilePage = () => {
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await fetchMe();
        setUserId(String(data._id || data.id || ""));
        setFullName(data.fullName || data.FirstName || "");
        setEmail(data.email || data.Email || "");
        setPhone(data.phone || "");
      } catch (err: any) {
        setError(err?.response?.data?.error || err?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
      <div>
    <Layout activeTab="Profile">
        <h1 className="text-4xl font-semibold text-gray-900 mb-1">Profile</h1>
        <p className="text-md text-[#4580A1] mb-8">
          Manage your account settings and preferences.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                readOnly={!editing}
                className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] ${editing ? '' : 'bg-gray-100'}`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                readOnly={!editing}
                className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] ${editing ? '' : 'bg-gray-100'}`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Phone Number
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                readOnly={!editing}
                className={`w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#4FC1FF] ${editing ? '' : 'bg-gray-100'}`}
              />
            </div>
          </div>
        </section>

        {/* Password is not displayed here for security. Use change password flow if needed. */}

        {error && <p className="text-red-500 mb-2">{error}</p>}
  <div className="flex gap-2 items-center mt-4">
          <Button variant="Blue" onClick={async () => {
            if (editing) {
              // save
              if (!userId) { setError('Missing user id'); return; }
              setLoading(true);
              try {
                const payload: any = { fullName, email, phone };
                await updateProfile(userId, payload);
                setEditing(false);
              } catch (err: any) {
                setError(err?.response?.data?.error || err?.message || 'Update failed');
              } finally {
                setLoading(false);
              }
            } else {
              setEditing(true);
            }
          }}>
            {editing ? (loading ? 'Saving...' : 'Save') : 'Edit'}
          </Button>
          {editing && (
            <Button variant="outline" onClick={() => { setEditing(false); setError(null); }}>
              Cancel
            </Button>
          )}
        </div>
    </Layout>
        <Footer />
      </div>
  );
};

export default ProfilePage;
