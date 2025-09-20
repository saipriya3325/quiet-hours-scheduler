import { useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function BlockForm() {
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  const createBlock = async () => {
    const user = await supabase.auth.getUser();
    const res = await fetch('/api/createBlock', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.data.user.id,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
      }),
    });

    const data = await res.json();
    console.log(data);
  };

  return (
    <div>
      <input type="datetime-local" onChange={e => setStartTime(e.target.value)} />
      <input type="datetime-local" onChange={e => setEndTime(e.target.value)} />
      <button onClick={createBlock}>Create Quiet Hour</button>
    </div>
  );
}
