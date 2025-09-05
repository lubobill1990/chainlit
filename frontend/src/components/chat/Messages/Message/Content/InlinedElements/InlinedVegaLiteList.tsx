import type { IVegaLiteElement } from '@chainlit/react-client';

import { VegaLiteElement } from '@/components/Elements/VegaLite';

interface Props {
  items: IVegaLiteElement[];
}

const InlinedVegaLiteList = ({ items }: Props) => (
  <div className="flex flex-col gap-2">
    {items.map((element, i) => {
      return (
        <div
          key={i}
          className="w-[600px] h-[400px]"
          style={{
            maxWidth: '100%',
          }}
        >
          <VegaLiteElement element={element} />
        </div>
      );
    })}
  </div>
);

export { InlinedVegaLiteList };
