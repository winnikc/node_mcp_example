import {
  McpServer,
  ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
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

server.registerTool(
  "get-all-countries",
  {
    title: "Get all countries details",
    description: "Tool to get all countries details from the REST API",
  },
  async () => {
    const response = await fetch(
      `https://restcountries.com/v3.1/all?fields=name,capital,region,population,area,flags,languages,currencies`
    );
    if (!response.ok) {
      throw new Error(`Failed to fetch countries data: ${response.statusText}`);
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

server.registerPrompt(
  "get-all-countries-prompt",
  {
    title: "Get all countries details prompt",
    description: "Prompt to get all countries details from the REST API",
  },
  () => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: "Use tool to get information how many countries use Spanish as official language",
        },
      },
    ],
  })
);

server.registerPrompt(
  "get-country-prompt",
  {
    title: "Get country details prompt",
    description: "Prompt to get country details from the REST API",
    argsSchema: {
      countryName: z
        .string()
        .describe("The name of the country to get details for"),
    },
  },
  ({ countryName }) => ({
    messages: [
      {
        role: "user",
        content: {
          type: "text",
          text: `Use tool to get information about a specific country named ${countryName}`,
        },
      },
    ],
  })
);

server.registerResource(
  "greeting",
  new ResourceTemplate("greeting://{name}", { list: undefined }),
  {
    title: "Greeting Resource", // Display name for UI
    description: "Dynamic greeting generator",
  },
  async (uri, { name }) => ({
    contents: [
      {
        uri: uri.href,
        text: `Hello, ${name}!`,
      },
    ],
  })
);

//Register a simple resource without parameters
const regionDataSet = [
  { region: "Europe", avgTemperature: "10" },
  { region: "Asia", avgTemperature: "20" },
  { region: "Africa", avgTemperature: "25" },
  { region: "North America", avgTemperature: "15" },
  { region: "South America", avgTemperature: "22" },
  { region: "Australia", avgTemperature: "18" },
  { region: "Antarctica", avgTemperature: "-30" },
];

server.registerResource(
  "regions-temperature",
  new ResourceTemplate("regions://all", { list: undefined }),
  {
    title: "All Regions Temperature Resource", // Display name for UI
    description: "Statistical average temperatures for all regions",
  },
  async (uri) => {
    const data = regionDataSet;
    return {
      contents: [
        {
          uri: "regions://all",
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);

const transport = new StdioServerTransport();
server.connect(transport);
