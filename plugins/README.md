# Does It Quantum plugin packages

All four packages use the public, read-only MCP server at `https://mcp.doesitquantum.com/mcp`. The [MCP documentation](https://doesitquantum.com/mcp/) describes direct installation and the catalog tools.

- [Claude Code](claude-code/) bundles the MCP server and the inventory skill. In [Claude's directory manager](https://claude.ai/directory/manage), submit a plugin bundle from `ThatGuySam/doesitquantum` with the path `plugins/claude-code` and pair it with the Does It Quantum MCP connector.
- [Cursor](cursor/) bundles the MCP server and the inventory skill. The [root marketplace manifest](../.cursor-plugin/marketplace.json) points to the package. Submit the public repository URL, `https://github.com/ThatGuySam/doesitquantum`, through the [Cursor Marketplace publish page](https://cursor.com/marketplace/publish).
- [ChatGPT and Codex](chatgpt/) share an Agent Plugins package. Build the ZIP with the manifests, assets, and skill at its root, then upload it through [OpenAI Platform Plugins](https://platform.openai.com/plugins). Keep the generated ZIP outside version control. [OpenAI submission guide](https://developers.openai.com/plugins/deploy/submission)
- [Gemini CLI](gemini/) uses the [root extension manifest](../gemini-extension.json) and the bundled context file. Install with `gemini extensions install https://github.com/ThatGuySam/doesitquantum`. The gallery discovers public repositories with the `gemini-cli-extension` GitHub topic and a root manifest. [Gemini CLI gallery requirements](https://geminicli.com/docs/extensions/releasing/)

To build the ChatGPT and Codex ZIP from the repository root:

```sh
cd plugins/chatgpt
zip -r ../../doesitquantum-chatgpt-plugin.zip plugin.json mcp.json assets skills
```
