import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "Example MCP Server",
  version: "1.0.0",
});

server.registerTool(
  "get-country",
  {
    title: "Get a specific country details",
    description:
      "Tool to get a specific country details from the REST API based on country",
    inputSchema: {
      countryName: z
        .string()
        .describe("The name of the country to get details for"),
    },
  },
  async ({ countryName }) => {
    const response = await fetch(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch country data: ${response.statusText}`);
    }
    const text = await response.text();
    return {
      content: [
        {
          type: "text",
          text,
        },
      ],
    };
  }
);







const transport = new StdioServerTransport();
server.connect(transport);

