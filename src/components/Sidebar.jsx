


// import React from 'react';
// import { Link } from 'react-router-dom';

// function Sidebar() {
//   return (
//     <div className="sidebar">
//       <Link to="/" className="sidebar-btn">🧠 New Chat</Link>
//       <Link to="/history" className="sidebar-btn">📜 Past Conversations</Link>
//     </div>
//   );
// }

// export default Sidebar;

import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="sidebar">
      <Link to="/" className="sidebar-btn">🧠 New Chat</Link>
      <Link to="/history" className="sidebar-btn">📜 Past Conversations</Link>
    </div>
  );
}

export default Sidebar;