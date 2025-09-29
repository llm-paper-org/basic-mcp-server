import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const transport = new StdioClientTransport({
  command: "node",
  args: ["server-1.js"]
});

const client = new Client(
  {
    name: "client-basique",
    version: "1.0.0"
  }
);

await client.connect(transport);
// Call a tool
const result = await client.callTool({
  name: "somme",
  arguments: {
    a: 32,
    b : 20
  }
});

console.log("Réponse du serveur:", result);
