# Publishing Guide for @jamie/tavily-mcp

## Pre-Publishing Checklist

### 1. Update Package Information

✅ **Already Done**: package.json has been updated with:
- Scoped name: `@jamie/tavily-mcp`
- Version bumped to `0.3.0`
- Added documentation files to package
- Updated description

⚠️ **You Need To Do**: Update the following placeholders in package.json:
- Replace `YOUR_USERNAME` with your GitHub username (3 places)
- Optionally update author field with your email

### 2. Build the Package

```bash
cd /Users/jamie/Code/tavily-mcp
npm run build
```

This will compile TypeScript and create the `build/` directory.

### 3. Test Locally (Optional but Recommended)

Test the package locally before publishing:

```bash
# Create a test link
npm link

# In another terminal/project, test it
npm link @jamie/tavily-mcp

# Or test directly
node build/index.js --list-tools
```

### 4. Commit Your Changes

```bash
git add .
git commit -m "feat: add environment variable configuration support

- Add support for configuring all tool parameters via env vars
- Implement 3-tier priority: tool call > env vars > defaults
- Add comprehensive documentation
- Bump version to 0.3.0"
```

### 5. Login to npm

If you haven't already logged in to npm:

```bash
npm login
```

You'll need:
- Your npm username
- Your npm password
- Your email
- 2FA code (if enabled)

### 6. Publish to npm

For a **scoped public package** (free):

```bash
npm publish --access public
```

For a **scoped private package** (requires paid npm account):

```bash
npm publish
```

### 7. Verify Publication

After publishing, verify it's available:

```bash
npm view @jamie/tavily-mcp
```

Or visit: https://www.npmjs.com/package/@jamie/tavily-mcp

## Using Your Published Package

### In Claude Desktop

Update your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "@jamie/tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
        "TAVILY_DEFAULT_MAX_RESULTS": "15",
        "TAVILY_DEFAULT_INCLUDE_IMAGES": "true"
      }
    }
  }
}
```

### In VS Code

Update your VS Code settings JSON:

```json
{
  "mcp": {
    "servers": {
      "tavily": {
        "command": "npx",
        "args": ["-y", "@jamie/tavily-mcp@latest"],
        "env": {
          "TAVILY_API_KEY": "${input:tavily_api_key}",
          "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
          "TAVILY_DEFAULT_MAX_RESULTS": "15"
        }
      }
    }
  }
}
```

### In Cline

Update your Cline MCP settings:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "@jamie/tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
        "TAVILY_DEFAULT_MAX_RESULTS": "20"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Alternative: Publish as Unscoped Package

If you prefer an unscoped package name (no `@jamie/`), update package.json:

```json
{
  "name": "tavily-mcp-jamie",
  ...
}
```

Then publish with:

```bash
npm publish
```

Note: Unscoped package names must be globally unique on npm.

## Troubleshooting

### "Package name already taken"

- Choose a different name, e.g., `@jamie/tavily-mcp-enhanced`
- Or use unscoped with unique suffix: `tavily-mcp-jamie-enhanced`

### "You must sign in to publish packages"

```bash
npm login
npm whoami  # Verify you're logged in
```

### "You do not have permission to publish"

- For scoped packages, add `--access public`
- Verify the scope `@jamie` matches your npm username

### "402 Payment Required"

- You're trying to publish a private scoped package
- Either make it public with `--access public` or upgrade to npm Pro

## After Publishing

1. ✅ Test installation: `npx @jamie/tavily-mcp@latest --list-tools`
2. ✅ Update your MCP clients to use the new package
3. ✅ Restart your MCP clients (Claude Desktop, VS Code, etc.)
4. ✅ Test that environment variables work correctly
5. ✅ Consider pushing to GitHub for version control

## GitHub Repository (Optional but Recommended)

If you want to create a GitHub repo:

```bash
# Create new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/tavily-mcp.git
git branch -M main
git push -u origin main
```

## Version Updates

When making future changes:

1. Update version in package.json: `0.3.0` → `0.3.1` (patch), `0.4.0` (minor), `1.0.0` (major)
2. Rebuild: `npm run build`
3. Commit changes: `git commit -am "feat: description"`
4. Publish: `npm publish --access public`

## Questions?

- npm documentation: https://docs.npmjs.com/
- MCP documentation: https://modelcontextprotocol.io/
- Tavily API: https://docs.tavily.com/
