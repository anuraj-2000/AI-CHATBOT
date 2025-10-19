

// import React from 'react';

// function History() {
//   const savedChats = JSON.parse(localStorage.getItem('chatHistory')) || [];

//   return (
//     <main className="main-content">
//       <h2>Past Conversations</h2>
//       {savedChats.map((chat) => (
//         <div key={chat.id} className="conversation-card">
//           {chat.messages.map((msg, i) => (
//             <div key={i}>
//               <strong>User:</strong> {msg.user}<br />
//               <strong>Soul AI:</strong> {msg.ai}
//             </div>
//           ))}
//           <div className="feedback">
//             <strong>Thumbs:</strong> {chat.feedback?.thumbs || 'N/A'}<br />
//             <strong>Rating:</strong> {chat.feedback?.rating || 'N/A'}<br />
//             <strong>Comment:</strong> {chat.feedback?.comment || 'N/A'}
//           </div>
//         </div>
//       ))}
//     </main>
//   );
// }

// export default History;


import React, { useEffect, useState } from 'react';

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('chatHistory')) || [];
    setHistory(saved);
  }, []);

  return (
    <div className="history-page">
      <h2>Past Conversations</h2>
      {history.map((chat) => (
        <div key={chat.id} className="chat-history">
          {chat.messages.map((msg, i) => (
            <div key={i}>
              <strong>User:</strong> {msg.user}
              <br />
              <strong>AI:</strong> {msg.ai}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default History;
