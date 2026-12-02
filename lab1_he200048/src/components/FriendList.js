import { useState } from "react";
import FriendItem from "./FriendItem";

function FriendList({ data }) {
  const [friends, setFriends] = useState(data);

  const handleToggleFollow = (id) => {
    setFriends(
      friends.map((f) =>
        f.id === id ? { ...f, isFollowing: !f.isFollowing } : f
      )
    );
  };

  return (
    <div>
      <h3>My friends</h3>
      <p>Total friends: {friends.length}</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={handleToggleFollow}
          />
        ))}
      </ul>
    </div>
  );
}

export default FriendList;
