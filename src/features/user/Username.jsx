import { useSelector } from "react-redux";

function Username() {
  const username = useSelector((state) => state.user.username);

  if (!username) return null;

  return (
    <div className="hidden items-center gap-2 md:flex">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-800 text-xs font-bold uppercase text-yellow-400">
        {username[0]}
      </span>
      <span className="text-sm font-semibold text-stone-700">{username}</span>
    </div>
  );
}

export default Username;
