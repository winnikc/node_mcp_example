
## Useful links:
- Link to github repository with MCP sdk for typescirpt:
`https://github.com/modelcontextprotocol/typescript-sdk`


## Code snippets:
- creating new server

```typescript
const server = new McpServer({
    name: "Example MCP Server",
    version: "1.0.0",
});
```
- connecting a server
```typescript
const transport = new StdioServerTransport();
server.connect(transport);
```


## Testing MCP SERVER
- launch below command in terminal or set it as a script in package.json file (currently under test script)

`npx -y @modelcontextprotocol/inspector npx -y tsx main.ts`

or 

`npm run test`

## register MCP server in vscode
- press ctrl + shift + p
- enter:
`MCP: List servers`
- select : add new mcp server
- select: Command (stdio)
- enter command to run server:
`npx -y tsx main.ts`
- enter name of server (example: mcp-demo), and hit enter
- select option workspace settings (available for project only) in the next question
you should be redirected to `mcp.json` configuration file

## MCP server initial correct configuration 
```
{
	"servers": {
		"mcp-demo-countries": {
			"type": "stdio",
			"command": "npx",
			"args": ["-y", "tsx", "main.ts"]
		}
	},
	"inputs": []
}
```