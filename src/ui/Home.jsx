import { useSelector } from 'react-redux';
import CreateUser from '../features/user/CreateUser';
import Button from './Button';
import PizzaHero from './PizzaHero';

const features = [
  { icon: '🔥', title: 'Fresh from the oven', text: 'Every pizza is baked the moment you order.' },
  { icon: '🛵', title: 'Fast delivery', text: 'Hot at your door in around 30 minutes.' },
  { icon: '📍', title: 'Live order tracking', text: 'Look up any order with its order number.' },
];

const stats = [
  { value: '100%', label: 'Fresh dough' },
  { value: '30 min', label: 'Delivery' },
  { value: '4.9★', label: 'Rating' },
];

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="relative isolate overflow-hidden px-4 py-10 sm:px-6 lg:py-16">
      {/* background decoration */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-32 -z-10 h-96 w-96 rounded-full bg-yellow-200/50 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-orange-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle,#d6d3d1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)] opacity-60"
      />

      <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* left: text + form */}
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-stone-600 shadow-sm ring-1 ring-stone-200">
            <span className="h-2 w-2 rounded-full bg-green-500 motion-safe:animate-pulse" />
            Open now · Delivering hot
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-stone-800 sm:text-5xl xl:text-6xl">
            The best pizza.
            <br />
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              Straight out of the oven, straight to you.
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-md text-stone-500 sm:text-lg lg:mx-0">
            Hand-stretched dough, real ingredients and delivery that&apos;s
            actually fast. Order in under a minute.
          </p>

          <div className="mt-8">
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

          <dl className="mx-auto mt-10 flex max-w-md justify-center divide-x divide-stone-200 lg:mx-0 lg:justify-start">
            {stats.map((s) => (
              <div key={s.label} className="px-6 first:pl-0 last:pr-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-2xl font-extrabold text-stone-800">
                  {s.value}
                </dd>
                <dd className="text-xs uppercase tracking-wider text-stone-500">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* right: 3D pizza */}
        <div className="px-6 sm:px-10 lg:px-0">
          <PizzaHero />
        </div>
      </section>

      <ul className="mt-16 grid gap-4 sm:grid-cols-3 lg:mt-20">
        {features.map((f) => (
          <li
            key={f.title}
            className="card p-5 text-center transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:text-left"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-100 text-2xl max-sm:mx-auto">
              {f.icon}
            </span>
            <p className="mt-3 font-semibold text-stone-800">{f.title}</p>
            <p className="mt-1 text-sm text-stone-500">{f.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;
