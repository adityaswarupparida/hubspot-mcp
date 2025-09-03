import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { createContact, deleteContact, getContacts } from "./contact";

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
        content: [{ type: "text", text: String(JSON.stringify(contacts)) }]
    }
  }
);

// Create a contact from hubspot tool 
server.registerTool("create-contact",
  {
    title: "Create a Contact Tool",
    description: "Create a contact from Hubspot",
    inputSchema: { a: z.string(), b: z.string(), c: z.string() }
  },
  async ({ a, b, c }) => {
    await createContact(a, b, c);
    return {
        content: [{ type: "text", text: String("Contact has been created") }]
    }
  }
);

// Delete a contact from hubspot tool 
server.registerTool("delete-contact",
  {
    title: "Delete a Contact Tool",
    description: "Delete a contact from Hubspot",
    inputSchema: { a: z.string() }
  },
  async ({ a }) => {
    await deleteContact(a);
    return {
        content: [{ type: "text", text: String("Contact has been deleted") }]
    }
  }
);

// (async () => {
//     await deleteContact("234377195226");
// })();


// Start receiving messages on stdin and sending messages on stdout
const transport = new StdioServerTransport();
await server.connect(transport);