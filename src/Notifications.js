// Notifications.js
import { useState } from 'react';

function Notifications() {
  const [notifications, setNotifications] = useState(0);

  return (
    <div>
      {notifications > 0 && <p>Vous avez {notifications} notification(s)</p>}
      <button onClick={() => setNotifications(notifications + 1)}>
        Ajouter une notification
      </button>
      <button onClick={() => setNotifications(0)}>
        Effacer
      </button>
    </div>
  );
}

export default Notifications;