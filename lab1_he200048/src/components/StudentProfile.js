import { useState } from "react";

function StudentProfile({ profile }) {
  const [isOnline, setIsOnline] = useState(profile.isOnline);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
        <img src={profile.avatar} alt="avatar" width="120" />
        <div>
          <h1>{profile.fullName}</h1>
          <p>Student Profile Card</p>
          <p>Student ID:{profile.studentId}</p>
          <p>{isOnline ? "Online" : "Offline"}</p>
        </div>
      </div>

      <h3>Information</h3>
      <p>
        {profile.fullName}-class {profile.className}-{profile.subject}
      </p>
      <p>
        <b>Class:</b> {profile.className}
      </p>
      <p>
        <b>Subject:</b> {profile.subject}
      </p>
      <p>
        <b>Hobbies</b>
      </p>
      <p>{profile.hobbies.join("   ")}</p>

      <h2>Current Student Status</h2>
      <div>
        {isOnline ? (
          <p>Online - Student is available now</p>
        ) : (
          <p>Offline - Student is not available now</p>
        )}
      </div>
      <button onClick={() => setIsOnline(!isOnline)}>
        Switch to {isOnline ? "Offline" : "Online"}
      </button>
    </div>
  );
}

export default StudentProfile;
