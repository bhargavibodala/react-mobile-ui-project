import "../styles/profile.css";


export default function Profile() {
  return (
    <div className="profile">
      <h2>Account Settings</h2>

      <div className="user">
        <img src="avatar" alt="Profile picture" />
        <div>
          <h3>Marry Doe</h3>
          <p>Marry@gmail.com</p>
        </div>
      </div>

      <p className="desc">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
        Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
        Erat, Sed Diam
      </p>
    </div>
  );
}
