import { Callout } from "@radix-ui/themes";

export function ErrorCallout({ message }: { message: string }) {
  if (!message) {
    return null;
  }

  return (
    <Callout.Root color="red" size="1" mt="4" role="alert">
      <Callout.Text>{message}</Callout.Text>
    </Callout.Root>
  );
}
