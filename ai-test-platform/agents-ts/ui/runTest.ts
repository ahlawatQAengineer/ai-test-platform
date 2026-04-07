import { PlaywrightAgent } from "./playwrightAgent";

async function test() {
  const agent = new PlaywrightAgent();

  const result = await agent.perform("https://example.com", [
    {
      action: "wait",
      selector: "h1"
    },
    {
      action: "assertText",
      selector: "h1",
      value: "Example Domain"
    }
  ]);

  console.log(result);
}

test();