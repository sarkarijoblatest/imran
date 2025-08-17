import { useState } from 'react';
import { signup } from '../services/api';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    age: '',
    gender: '',
    bio: '',
    location: '',
    religion: '',
    caste: '',
    interests: '',
    language: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await signup({
        ...formData,
        age: parseInt(formData.age),
        interests: formData.interests.split(',').map(item => item.trim()),
        language: formData.language.split(',').map(item => item.trim()),
      });
      console.log(data);
      navigate('/login');
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-4">Signup</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full p-2 border" required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full p-2 border" required />
        <input type="text" name="name" placeholder="Name" onChange={handleChange} className="w-full p-2 border" required />
        <input type="number" name="age" placeholder="Age" onChange={handleChange} className="w-full p-2 border" required />
        <input type="text" name="gender" placeholder="Gender" onChange={handleChange} className="w-full p-2 border" required />
        <textarea name="bio" placeholder="Bio" onChange={handleChange} className="w-full p-2 border"></textarea>
        <input type="text" name="location" placeholder="Location" onChange={handleChange} className="w-full p-2 border" />
        <input type="text" name="religion" placeholder="Religion" onChange={handleChange} className="w-full p-2 border" />
        <input type="text" name="caste" placeholder="Caste" onChange={handleChange} className="w-full p-2 border" />
        <input type="text" name="interests" placeholder="Interests (comma separated)" onChange={handleChange} className="w-full p-2 border" />
        <input type="text" name="language" placeholder="Languages (comma separated)" onChange={handleChange} className="w-full p-2 border" />
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Signup</button>
      </form>
    </div>
  );
};

export default Signup;
