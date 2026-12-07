// A pure-CSS "3D" pizza: tilted in perspective, slowly spinning,
// with floating ingredients and info cards around it.

const pepperoni = [
  [30, 36], [28, 62], [50, 50], [46, 22], [68, 32],
  [70, 62], [54, 76], [34, 76], [52, 30],
];
const olives = [[40, 50], [62, 48], [38, 62], [58, 64], [24, 50], [76, 46]];
const basil = [[42, 34], [64, 72], [26, 66], [72, 40], [48, 64]];

function Topping({ pos, className, style, children }) {
  return (
    <span
      className={`absolute -translate-x-1/2 -translate-y-1/2 ${className ?? ''}`}
      style={{ top: `${pos[0]}%`, left: `${pos[1]}%`, ...style }}
    >
      {children}
    </span>
  );
}

function FloatingCard({ className, delay, icon, title, text }) {
  return (
    <div
      className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-xl shadow-stone-300/50 ring-1 ring-stone-100 backdrop-blur motion-safe:animate-float ${className}`}
      style={{ animationDelay: delay }}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-100 text-xl">
        {icon}
      </span>
      <span>
        <span className="block text-sm font-bold text-stone-800">{title}</span>
        <span className="block text-xs text-stone-500">{text}</span>
      </span>
    </div>
  );
}

function PizzaHero() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem] select-none" aria-hidden>
      {/* glow */}
      <div className="absolute inset-[8%] rounded-full bg-gradient-to-br from-yellow-300 to-orange-400 opacity-50 blur-3xl" />

      {/* floating ingredients */}
      {[
        ['🍅', 'left-[2%] top-[8%] text-4xl', '0s'],
        ['🌶️', 'right-[4%] top-[2%] text-3xl', '1.2s'],
        ['🧀', 'right-[0%] top-[46%] text-4xl', '2.4s'],
        ['🌿', 'left-[0%] bottom-[22%] text-3xl', '0.6s'],
        ['🍄', 'left-[38%] -bottom-[2%] text-3xl', '1.8s'],
      ].map(([emoji, pos, delay]) => (
        <span
          key={emoji}
          className={`absolute z-20 drop-shadow-lg motion-safe:animate-float-slow ${pos}`}
          style={{ animationDelay: delay }}
        >
          {emoji}
        </span>
      ))}

      {/* tilted plate + pizza */}
      <div className="absolute inset-[10%]" style={{ perspective: '1000px' }}>
        {/* shadow under the plate */}
        <div className="absolute -bottom-[6%] left-[10%] h-[14%] w-[80%] rounded-[50%] bg-stone-900/25 blur-xl" />

        <div className="relative h-full w-full" style={{ transform: 'rotateX(22deg)' }}>
          {/* plate */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-white to-stone-200 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.35),inset_0_-6px_12px_rgba(0,0,0,0.08)]" />

          {/* pizza */}
          <div className="absolute inset-[6%] motion-safe:animate-spin-slow">
            {/* crust */}
            <div
              className="absolute inset-0 rounded-full shadow-[inset_0_-8px_14px_rgba(120,53,15,0.45),0_6px_12px_rgba(120,53,15,0.35)]"
              style={{ background: 'radial-gradient(circle at 45% 40%, #f5c26b 55%, #d98b2b 85%, #a8601a 100%)' }}
            />
            {/* sauce */}
            <div
              className="absolute inset-[8%] rounded-full"
              style={{ background: 'radial-gradient(circle, #dc2626 60%, #b91c1c 100%)' }}
            />
            {/* cheese */}
            <div
              className="absolute inset-[10%] overflow-hidden rounded-full shadow-[inset_0_0_18px_rgba(180,83,9,0.45)]"
              style={{
                background:
                  'radial-gradient(circle at 30% 30%, #fef3c7 0 8%, transparent 9%), radial-gradient(circle at 70% 60%, #fef3c7 0 7%, transparent 8%), radial-gradient(circle at 40% 75%, #fde68a 0 9%, transparent 10%), radial-gradient(circle at 45% 40%, #fde68a, #fbbf24 55%, #f59e0b 100%)',
              }}
            >
              {/* slice cuts */}
              {[0, 45, 90, 135].map((deg) => (
                <span
                  key={deg}
                  className="absolute left-1/2 top-0 h-full w-[2px] -translate-x-1/2 bg-amber-800/25"
                  style={{ transform: `rotate(${deg}deg)` }}
                />
              ))}
            </div>

            {/* toppings */}
            {pepperoni.map((p) => (
              <Topping
                key={`p${p}`}
                pos={p}
                className="h-[13%] w-[13%] rounded-full shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
                style={{
                  background:
                    'radial-gradient(circle at 35% 35%, #ef4444 0 15%, transparent 16%), radial-gradient(circle at 65% 60%, #7f1d1d 0 10%, transparent 11%), radial-gradient(circle, #dc2626 55%, #991b1b 100%)',
                }}
              />
            ))}
            {olives.map((p) => (
              <Topping
                key={`o${p}`}
                pos={p}
                className="h-[5.5%] w-[5.5%] rounded-full border-[3px] border-stone-800 shadow-sm"
              />
            ))}
            {basil.map((p, i) => (
              <Topping
                key={`b${p}`}
                pos={p}
                className="h-[6%] w-[10%] rounded-[50%] bg-gradient-to-br from-green-500 to-green-700 shadow-sm"
                style={{ rotate: `${i * 47}deg` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* info cards */}
      <FloatingCard
        className="-left-2 top-[18%] sm:-left-8"
        delay="0s"
        icon="🛵"
        title="30 min"
        text="Fast delivery"
      />
      <FloatingCard
        className="-right-2 bottom-[12%] sm:-right-6"
        delay="1.5s"
        icon="⭐"
        title="4.9 rating"
        text="2k+ happy eaters"
      />
    </div>
  );
}

export default PizzaHero;
