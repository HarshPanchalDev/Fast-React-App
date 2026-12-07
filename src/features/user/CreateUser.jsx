import { useState } from 'react';
import Button from '../../ui/Button';
import { useDispatch } from 'react-redux';
import { updateName } from './userSlice';
import { useNavigate } from 'react-router-dom';

function CreateUser() {
  const [username, setUsername] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (!username) return;
    dispatch(updateName(username));
    navigate('/menu');
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card mx-auto max-w-md p-6 lg:mx-0 text-left shadow-xl shadow-stone-200/60 sm:p-8"
    >
      <p className="font-semibold text-stone-800 sm:text-lg">
        👋 Welcome! Let&apos;s start with your name
      </p>
      <p className="mt-1 text-sm text-stone-500">
        We&apos;ll use it to personalise your order.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Your full name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="input"
        />
        <div className="shrink-0">
          <Button type="primary" disabled={!username}>
            Start ordering
          </Button>
        </div>
      </div>
    </form>
  );
}

export default CreateUser;
