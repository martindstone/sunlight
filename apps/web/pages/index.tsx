import { Theme, Heading, Text } from "@radix-ui/themes";

export default function Home() {
  return (
    <Theme>
      <main style={{ padding: "2rem" }}>
        <Heading>Sunlight Mirror</Heading>
        <Text>This is the Next.js starter frontend.</Text>
      </main>
    </Theme>
  );
}
