import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';

const features = [
  { icon: '🔥', title: 'Fresh from the oven', text: 'Every pizza is baked the moment you order.' },
  { icon: '🛵', title: 'Fast delivery', text: 'Hot at your door in around 30 minutes.' },
  { icon: '📍', title: 'Live order tracking', text: 'Look up any order with its order number.' },
];

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="relative isolate px-4 py-12 sm:px-6 sm:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-80 max-w-2xl rounded-full bg-yellow-300/40 blur-3xl"
      />

      <div className="mx-auto max-w-2xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-stone-600 shadow-sm ring-1 ring-stone-200">
          🍕 Fast React Pizza Co.
        </span>

        <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-stone-800 sm:text-6xl">
          The best pizza.
          <br />
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            Straight out of the oven, straight to you.
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-md text-stone-500 sm:text-lg">
          Hand-stretched dough, real ingredients and delivery that&apos;s
          actually fast. Order in under a minute.
        </p>

        <div className="mt-10">
          {username === '' ? (
            <CreateUser />
          ) : (
            <div className="space-y-4">
              <p className="text-stone-500">
                Welcome back,{' '}
                <span className="font-semibold text-stone-800">{username}</span>{' '}
                👋
              </p>
              <Button to="/menu" type="primary">
                Continue ordering &rarr;
              </Button>
            </div>
          )}
        </div>
      </div>

      <ul className="mx-auto mt-16 grid max-w-3xl gap-4 sm:grid-cols-3">
        {features.map((f) => (
          <li key={f.title} className="card p-5 text-center sm:text-left">
            <span className="text-2xl">{f.icon}</span>
            <p className="mt-2 font-semibold text-stone-800">{f.title}</p>
            <p className="mt-1 text-sm text-stone-500">{f.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
