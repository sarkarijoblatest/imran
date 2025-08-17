import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getUserProfile, updateUserProfile } from '../services/api';
import useAuthStore from '../store/authStore';
import ProfileHeader from '../components/ProfileHeader';

const Profile = () => {
  const { id } = useParams();
  const { user: authUser } = useAuthStore();
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await getUserProfile(id);
        setUser(data);
        setFormData(data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchUser();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await updateUserProfile(id, {
        ...formData,
        age: parseInt(formData.age),
        interests: Array.isArray(formData.interests) ? formData.interests : formData.interests.split(',').map(item => item.trim()),
        language: Array.isArray(formData.language) ? formData.language : formData.language.split(',').map(item => item.trim()),
      });
      setUser(data.user);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
    }
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <ProfileHeader user={user} />
      {authUser?.id === id && (
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="bg-blue-500 text-white p-2 rounded mt-4"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      )}

      {isEditing && (
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full p-2 border" />
          <input type="number" name="age" value={formData.age} onChange={handleChange} className="w-full p-2 border" />
          <textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full p-2 border"></textarea>
          {/* Add other fields as needed */}
          <button type="submit" className="w-full bg-green-500 text-white p-2 rounded">
            Save Changes
          </button>
        </form>
      )}
    </div>
  );
};

export default Profile;
