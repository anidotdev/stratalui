import { AsciiProgress } from 'stratalui';

export default function Example() {
  return (
    <AsciiProgress
      value={68}
      width={28}
      label="Build progress"
      metaLeft="0%"
      metaRight="100%"
    />
  );
}
