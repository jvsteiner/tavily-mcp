# Environment Variable Configuration Guide

This document provides a comprehensive guide to configuring the Tavily MCP server using environment variables.

## Overview

The Tavily MCP server now supports global configuration defaults via environment variables. This allows you to set default values for all tool parameters that will be applied automatically, while still allowing per-call overrides.

## Configuration Priority

When a tool is called, parameter values are resolved in the following order (highest to lowest priority):

1. **Tool Call Parameters** - Values explicitly provided in the tool call
2. **Environment Variables** - Global defaults set via `TAVILY_DEFAULT_*` variables
3. **Hardcoded Defaults** - Built-in default values in the code

## Environment Variable Reference

All environment variables follow the naming convention: `TAVILY_DEFAULT_{PARAMETER_NAME}`

### Search Tool Configuration

| Environment Variable | Type | Valid Values | Default | Description |
|---------------------|------|--------------|---------|-------------|
| `TAVILY_DEFAULT_SEARCH_DEPTH` | string | `basic`, `advanced` | `basic` | Depth of search processing |
| `TAVILY_DEFAULT_TOPIC` | string | `general`, `news` | `general` | Search topic category |
| `TAVILY_DEFAULT_DAYS` | number | any positive integer | `3` | Days back for news search |
| `TAVILY_DEFAULT_MAX_RESULTS` | number | 5-20 | `10` | Maximum number of results |
| `TAVILY_DEFAULT_INCLUDE_IMAGES` | boolean | `true`, `false` | `false` | Include images in results |
| `TAVILY_DEFAULT_INCLUDE_IMAGE_DESCRIPTIONS` | boolean | `true`, `false` | `false` | Include image descriptions |
| `TAVILY_DEFAULT_INCLUDE_RAW_CONTENT` | boolean | `true`, `false` | `false` | Include raw HTML content |
| `TAVILY_DEFAULT_INCLUDE_FAVICON` | boolean | `true`, `false` | `false` | Include favicon URLs |
| `TAVILY_DEFAULT_COUNTRY` | string | country name | `""` | Country to prioritize (lowercase) |

### Extract Tool Configuration

| Environment Variable | Type | Valid Values | Default | Description |
|---------------------|------|--------------|---------|-------------|
| `TAVILY_DEFAULT_EXTRACT_DEPTH` | string | `basic`, `advanced` | `basic` | Depth of content extraction |
| `TAVILY_DEFAULT_FORMAT` | string | `markdown`, `text` | `markdown` | Output format |
| `TAVILY_DEFAULT_INCLUDE_IMAGES` | boolean | `true`, `false` | `false` | Include images |
| `TAVILY_DEFAULT_INCLUDE_FAVICON` | boolean | `true`, `false` | `false` | Include favicon URLs |

### Crawl Tool Configuration

| Environment Variable | Type | Valid Values | Default | Description |
|---------------------|------|--------------|---------|-------------|
| `TAVILY_DEFAULT_MAX_DEPTH` | number | min: 1 | `1` | Maximum crawl depth |
| `TAVILY_DEFAULT_MAX_BREADTH` | number | min: 1 | `20` | Links per page |
| `TAVILY_DEFAULT_LIMIT` | number | min: 1 | `50` | Total links to process |
| `TAVILY_DEFAULT_ALLOW_EXTERNAL` | boolean | `true`, `false` | `true` | Allow external links |
| `TAVILY_DEFAULT_EXTRACT_DEPTH` | string | `basic`, `advanced` | `basic` | Extraction depth |
| `TAVILY_DEFAULT_FORMAT` | string | `markdown`, `text` | `markdown` | Output format |
| `TAVILY_DEFAULT_INCLUDE_FAVICON` | boolean | `true`, `false` | `false` | Include favicon URLs |

### Map Tool Configuration

| Environment Variable | Type | Valid Values | Default | Description |
|---------------------|------|--------------|---------|-------------|
| `TAVILY_DEFAULT_MAX_DEPTH` | number | min: 1 | `1` | Maximum mapping depth |
| `TAVILY_DEFAULT_MAX_BREADTH` | number | min: 1 | `20` | Links per page |
| `TAVILY_DEFAULT_LIMIT` | number | min: 1 | `50` | Total links to process |
| `TAVILY_DEFAULT_ALLOW_EXTERNAL` | boolean | `true`, `false` | `true` | Allow external links |

## Boolean Value Formats

Boolean environment variables accept multiple formats (case-insensitive):

- **True values**: `true`, `1`, `yes`
- **False values**: `false`, `0`, `no`

## Configuration Examples

### Example 1: High-Quality Search Configuration

Configure the server for detailed, high-quality searches:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
        "TAVILY_DEFAULT_MAX_RESULTS": "20",
        "TAVILY_DEFAULT_INCLUDE_IMAGES": "true",
        "TAVILY_DEFAULT_INCLUDE_IMAGE_DESCRIPTIONS": "true",
        "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "true",
        "TAVILY_DEFAULT_INCLUDE_FAVICON": "true"
      }
    }
  }
}
```

### Example 2: Deep Web Crawling Configuration

Configure for comprehensive website exploration:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_MAX_DEPTH": "3",
        "TAVILY_DEFAULT_MAX_BREADTH": "50",
        "TAVILY_DEFAULT_LIMIT": "200",
        "TAVILY_DEFAULT_EXTRACT_DEPTH": "advanced",
        "TAVILY_DEFAULT_FORMAT": "markdown",
        "TAVILY_DEFAULT_ALLOW_EXTERNAL": "false"
      }
    }
  }
}
```

### Example 3: Fast, Basic Operations

Configure for quick, lightweight operations:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
        "TAVILY_DEFAULT_MAX_RESULTS": "5",
        "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
        "TAVILY_DEFAULT_FORMAT": "text",
        "TAVILY_DEFAULT_MAX_DEPTH": "1",
        "TAVILY_DEFAULT_MAX_BREADTH": "10",
        "TAVILY_DEFAULT_LIMIT": "25"
      }
    }
  }
}
```

### Example 4: Mixed Configuration with Overrides

You can set defaults but still override them in specific tool calls:

**Configuration:**
```json
{
  "env": {
    "TAVILY_API_KEY": "your-api-key-here",
    "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
    "TAVILY_DEFAULT_MAX_RESULTS": "10"
  }
}
```

**Tool Call:**
```javascript
// This call will use: search_depth="advanced" (override), max_results=10 (default)
await tavilySearch({
  query: "AI news",
  search_depth: "advanced"  // Overrides the default
  // max_results will use the default of 10
});
```

## VS Code Configuration

For VS Code, add environment variables to your User Settings (JSON):

```json
{
  "mcp": {
    "servers": {
      "tavily": {
        "command": "npx",
        "args": ["-y", "tavily-mcp@latest"],
        "env": {
          "TAVILY_API_KEY": "${input:tavily_api_key}",
          "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
          "TAVILY_DEFAULT_MAX_RESULTS": "15",
          "TAVILY_DEFAULT_INCLUDE_IMAGES": "true"
        }
      }
    }
  }
}
```

## Cline Configuration

For Cline, edit the settings file at:
- macOS: `~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json`
- Windows: `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\cline_mcp_settings.json`

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
        "TAVILY_DEFAULT_EXTRACT_DEPTH": "advanced",
        "TAVILY_DEFAULT_MAX_RESULTS": "20"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Troubleshooting

### Environment Variables Not Working?

1. **Check the syntax**: Ensure environment variable names are spelled correctly with the `TAVILY_DEFAULT_` prefix
2. **Verify data types**: 
   - Booleans: use `"true"` or `"false"` (as strings in JSON)
   - Numbers: use plain integers like `"15"` (as strings in JSON)
   - Strings: use quoted values like `"advanced"`
3. **Restart your MCP client**: Changes to environment variables require restarting the client
4. **Check for typos**: Common mistakes include `TAVILIY` instead of `TAVILY`, or missing underscores

### Values Not Applying?

Remember the priority order:
1. If you pass a parameter explicitly in a tool call, it will **always** override the environment variable
2. Environment variables only set **defaults** for when parameters are not provided

### Invalid Values?

If an environment variable has an invalid value:
- The parser will ignore it
- The hardcoded default will be used instead
- No error will be thrown (fail-safe behavior)

## Best Practices

1. **Set sensible defaults**: Configure defaults that match your most common use case
2. **Document your configuration**: Add comments in your config files explaining why you chose specific defaults
3. **Use overrides sparingly**: Rely on defaults for consistency, override only when necessary
4. **Test your configuration**: After setting up, verify the defaults are working as expected
5. **Version control**: Keep your MCP configurations in version control (excluding API keys)

## Security Considerations

- **Never commit API keys**: Use environment variables or secret management for `TAVILY_API_KEY`
- **Rotate keys regularly**: Change your API key periodically
- **Limit scope**: Set restrictive defaults if sharing configurations with others

## Additional Resources

- [Tavily API Documentation](https://docs.tavily.com)
- [MCP Server Documentation](https://github.com/tavily-ai/tavily-mcp)
- [Report Issues](https://github.com/tavily-ai/tavily-mcp/issues)
