import { Suspense, lazy } from 'react';

import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Skeleton } from '@/components/ui/skeleton';

import { useFetch } from 'hooks/useFetch';

import { type IVegaLiteElement } from 'client-types/';

const VegaEmbed = lazy(() => import("react-vega").then(module => ({ default: module.VegaEmbed })));

interface Props {
  element: IVegaLiteElement;
}

const _VegaLiteElement = ({ element }: Props) => {
  const { data, error, isLoading } = useFetch(element.url || null);

  if (isLoading) {
    return <div>Loading...</div>;
  } else if (error) {
    return <div>An error occurred</div>;
  }

  let state;

  if (data) {
    state = data;
  } else {
    return null;
  }

  return (
    <Suspense fallback={<Skeleton className="h-full rounded-md" />}>
      <VegaEmbed
        className={`${element.display}-vega`}
        spec={state}
        options={{ actions: false }}
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '1rem',
          overflow: 'hidden'
        }}
      />
    </Suspense>
  );
};

const VegaLiteElement = (props: Props) => {
  return (
    <ErrorBoundary prefix="Failed to load chart.">
      <_VegaLiteElement {...props} />
    </ErrorBoundary>
  );
};

export { VegaLiteElement };
