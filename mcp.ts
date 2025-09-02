import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { getContacts } from "./contact";

// Create an MCP server
const server = new McpServer({
  name: "demo-server",
  version: "1.0.0"
});

// Add an addition tool
server.registerTool("add",
  {
    title: "Addition Tool",
    description: "Add two numbers",
    inputSchema: { a: z.number(), b: z.number() }
  },
  async ({ a, b }) => ({
    content: [{ type: "text", text: String(a + b) }]
  })
);

// Get all contacts from hubspot tool 
server.registerTool("get-contacts",
  {
    title: "Get Contacts Tool",
    description: "Get all contacts from Hubspot",
    inputSchema: {}
  },
  async () => {
    const contacts = await getContacts();
    return {
        content: [{ type: "text", text: String(contacts) }]
    }
  }
);

// (async () => {
//     const contacts = await getContacts();
//     console.log(contacts);
// })()



// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
await server.connect(transport);