import { useRouteError } from 'react-router-dom';
import LinkButton from './LinkButton';

function Error() {
  const error = useRouteError();
  console.log(error);

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="card w-full max-w-md p-8 text-center">
        <div className="text-5xl">😢</div>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-stone-800">
          Something went wrong
        </h1>
        <p className="mt-2 break-words text-sm text-stone-500">
          {error.data || error.message}
        </p>
        <div className="mt-6">
          <LinkButton to="-1">&larr; Go back</LinkButton>
        </div>
      </div>
    </div>
  );
}

export default Error;
