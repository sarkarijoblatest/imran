import useAuthStore from '../store/authStore';

const Home = () => {
  const { user } = useAuthStore();

  return (
    <div>
      <h1 className="text-3xl font-bold">
        {user ? `Welcome, ${user.id}` : 'Welcome to Milapnet'}
      </h1>
      <p className="mt-4">
        This is the home page. The feed will be displayed here.
      </p>
    </div>
  );
};

export default Home;
