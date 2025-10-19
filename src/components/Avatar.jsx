import React from 'react';
import botIcon from './assets/bot icon.png'

function Avatar() {
  return (
    <div className="avatar">
      <img
        src={botIcon}
        alt="Bot Icon"
        className="avatar-img"
      />
    </div>
  );
}

export default Avatar;