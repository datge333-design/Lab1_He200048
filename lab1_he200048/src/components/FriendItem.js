function FriendItem({ friend, onToggleFollow }) {
  return (
    <li
      style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: 8,
        fontWeight: "bold",
      }}
    >
      <span>
        {friend.name} ({friend.age}) - {friend.address}
      </span>
      <button onClick={() => onToggleFollow(friend.id)}>
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </li>
  );
}

export default FriendItem;
