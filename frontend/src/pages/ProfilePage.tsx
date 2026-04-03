import { useEffect, useState } from "react";
import Layout from "../components/Layout"; // Restored original Layout
import Footer from "../components/Footer";
import { Card, CardContent } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import { fetchMe, updateProfile } from "../lib/profile.api";
import { FaUser, FaEnvelope, FaPhone, FaEdit, FaSave, FaTimes } from "react-icons/fa";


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

  const handleSave = async () => {
    if (!userId) { setError('Missing user id'); return; }
    setLoading(true);
    try {
      const payload: any = { fullName, email, phone };
      await updateProfile(userId, payload);
      setEditing(false);
      setError(null);
    } catch (err: any) {
      setError(err?.response?.data?.error || err?.message || 'Update failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-['Kumbh_Sans']">
      <Layout activeTab="Profile">
        {/* Header - Styled like Hero text */}
        <div className="mb-8">
          <h1 className="text-[#242F46] font-bold text-3xl md:text-4xl mb-2">
            Profile Settings
          </h1>
          <p className="text-[#4580A1] text-lg opacity-80">
            Manage your account settings and preferences.
          </p>
        </div>

        {/* Profile Card - Keeping the "Assistance Card" style */}
        <Card className="max-w-4xl rounded-[27px] bg-white border border-gray-100 shadow-[0_4px_15.7px_rgba(0,0,0,0.08)] overflow-hidden">
          <CardContent className="p-6 md:p-10">
            <h2 className="text-xl font-bold text-[#242F46] mb-8 flex items-center gap-2">
              Personal Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-[#242F46]">
                  <FaUser className="text-[#4FC1FF] text-xs" /> Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  readOnly={!editing}
                  className={`w-full border rounded-xl px-4 py-2.5 transition-all outline-none ${
                    editing 
                      ? 'border-[#4FC1FF] ring-2 ring-[#4FC1FF]/10' 
                      : 'border-gray-200 bg-gray-50 text-gray-500'
                  }`}
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-[#242F46]">
                  <FaEnvelope className="text-[#4FC1FF] text-xs" /> Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  readOnly={!editing}
                  className={`w-full border rounded-xl px-4 py-2.5 transition-all outline-none ${
                    editing 
                      ? 'border-[#4FC1FF] ring-2 ring-[#4FC1FF]/10' 
                      : 'border-gray-200 bg-gray-50 text-gray-500'
                  }`}
                />
              </div>

              {/* Phone */}
              <div className="space-y-2 md:col-span-2">
                <label className="flex items-center gap-2 text-sm font-semibold text-[#242F46]">
                  <FaPhone className="text-[#4FC1FF] text-xs" /> Phone Number
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  readOnly={!editing}
                  className={`w-full border rounded-xl px-4 py-2.5 transition-all outline-none ${
                    editing 
                      ? 'border-[#4FC1FF] ring-2 ring-[#4FC1FF]/10' 
                      : 'border-gray-200 bg-gray-50 text-gray-500'
                  }`}
                />
              </div>
            </div>

            {error && <p className="text-red-500 mt-4 text-sm font-medium">{error}</p>}

            {/* Actions */}
            <div className="flex gap-3 mt-10">
              {!editing ? (
                <Button 
                  variant="solid" 
                  className="px-8 h-11 flex items-center gap-2"
                  onClick={() => setEditing(true)}
                >
                  <FaEdit className="text-sm" /> Edit
                </Button>
              ) : (
                <>
                  <Button 
                    variant="solid" 
                    className="px-8 h-11 flex items-center gap-2"
                    onClick={handleSave}
                    disabled={loading}
                  >
                    <FaSave className="text-sm" /> {loading ? 'Saving...' : 'Save'}
                  </Button>
                  <Button 
                    variant="outline" 
                    className="px-8 h-11 flex items-center gap-2"
                    onClick={() => { setEditing(false); setError(null); }}
                  >
                    <FaTimes className="text-sm" /> Cancel
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </Layout>
      <Footer />
    </div>
  );
};

export default ProfilePage;