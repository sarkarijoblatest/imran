const PostCard = ({ post }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 mb-4">
      <div className="flex items-center mb-4">
        <img
          src={post.author.profilePic || 'https://via.placeholder.com/40'}
          alt={post.author.name}
          className="w-10 h-10 rounded-full mr-4"
        />
        <div>
          <p className="font-bold">{post.author.name}</p>
          <p className="text-sm text-gray-500">
            {new Date(post.createdAt).toLocaleString()}
          </p>
        </div>
      </div>
      {post.text && <p className="mb-4">{post.text}</p>}
      {post.imageUrl && (
        <img src={post.imageUrl} alt="Post" className="rounded-lg w-full" />
      )}
    </div>
  );
};

export default PostCard;
