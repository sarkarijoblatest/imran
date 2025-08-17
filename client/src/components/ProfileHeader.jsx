const ProfileHeader = ({ user }) => {
  return (
    <div className="bg-white shadow-md rounded-lg">
      <div
        className="h-48 bg-gray-300 bg-cover bg-center"
        style={{ backgroundImage: `url(${user.coverPhoto || 'https://via.placeholder.com/800x300'})` }}
      ></div>
      <div className="p-4">
        <div className="flex items-end -mt-16">
          <img
            src={user.profilePic || 'https://via.placeholder.com/150'}
            alt={user.name}
            className="w-32 h-32 rounded-full border-4 border-white"
          />
          <div className="ml-4">
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-gray-600">@{user.email.split('@')[0]}</p>
          </div>
        </div>
        <p className="mt-4">{user.bio}</p>
        <div className="mt-4 flex space-x-4">
          <div>
            <p className="font-bold">{user.posts?.length || 0}</p>
            <p className="text-gray-600">Posts</p>
          </div>
          <div>
            <p className="font-bold">{user.friends?.length || 0}</p>
            <p className="text-gray-600">Friends</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
