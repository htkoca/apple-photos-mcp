# Apple Photos MCP

Search, organize, import, and export photos in a local macOS Photos library.

## Hermes Agent

```sh
hermes plugins install htkoca/apple-photos-mcp/plugin --no-enable
hermes plugins enable apple-photos-mcp
```

Run Hermes on the Mac that hosts the library with Node.js and Python on its `PATH`. Grant Hermes or the launching terminal Full Disk Access. In a new session, load `apple-photos-mcp:apple-photos` and run the Apple Photos `doctor` tool.

The bundled server installs Python dependencies on first use and reads local Photos data. Hermes asks for approval before each call. Library editing also requires the server's write opt-in and uses Photos.app. Requested photos and metadata can reach the configured model provider.

[Full setup and tool documentation](https://github.com/htkoca/apple-photos-mcp)
