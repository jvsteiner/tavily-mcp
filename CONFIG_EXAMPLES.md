# Configuration Examples for Context Management

## Low-Context Configuration (Minimize Token Usage)

This configuration is optimized to minimize the amount of context returned by the Tavily MCP server, preventing context window overflow in your AI agents.

### Claude Desktop - Minimal Context Configuration

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "@jvsteiner/tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        
        "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
        "TAVILY_DEFAULT_MAX_RESULTS": "5",
        "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
        "TAVILY_DEFAULT_INCLUDE_IMAGE_DESCRIPTIONS": "false",
        "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
        "TAVILY_DEFAULT_INCLUDE_FAVICON": "false",
        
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

### VS Code - Minimal Context Configuration

```json
{
  "mcp": {
    "inputs": [
      {
        "type": "promptString",
        "id": "tavily_api_key",
        "description": "Tavily API Key",
        "password": true
      }
    ],
    "servers": {
      "tavily": {
        "command": "npx",
        "args": ["-y", "@jamie/tavily-mcp@latest"],
        "env": {
          "TAVILY_API_KEY": "${input:tavily_api_key}",
          
          "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
          "TAVILY_DEFAULT_MAX_RESULTS": "5",
          "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
          "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
          
          "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
          "TAVILY_DEFAULT_FORMAT": "text",
          
          "TAVILY_DEFAULT_MAX_DEPTH": "1",
          "TAVILY_DEFAULT_MAX_BREADTH": "10",
          "TAVILY_DEFAULT_LIMIT": "25"
        }
      }
    }
  }
}
```

### Cline - Minimal Context Configuration

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "@jamie/tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        
        "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
        "TAVILY_DEFAULT_MAX_RESULTS": "5",
        "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
        "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
        
        "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
        "TAVILY_DEFAULT_FORMAT": "text",
        
        "TAVILY_DEFAULT_MAX_DEPTH": "1",
        "TAVILY_DEFAULT_MAX_BREADTH": "10",
        "TAVILY_DEFAULT_LIMIT": "25"
      },
      "disabled": false,
      "autoApprove": []
    }
  }
}
```

## Context Levels Explained

### Ultra-Minimal (Smallest Context Footprint)

Best for: Quick lookups, agents with very limited context windows

```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_MAX_RESULTS": "3",
  "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
  "TAVILY_DEFAULT_INCLUDE_IMAGE_DESCRIPTIONS": "false",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  "TAVILY_DEFAULT_INCLUDE_FAVICON": "false",
  
  "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
  "TAVILY_DEFAULT_FORMAT": "text",
  
  "TAVILY_DEFAULT_MAX_DEPTH": "1",
  "TAVILY_DEFAULT_MAX_BREADTH": "5",
  "TAVILY_DEFAULT_LIMIT": "10"
}
```

**Estimated tokens per search**: ~2,000-4,000 tokens
**Estimated tokens per crawl**: ~1,000-3,000 tokens

### Low Context (Balanced)

Best for: Most general use cases, standard agents

```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_MAX_RESULTS": "5",
  "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  
  "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
  "TAVILY_DEFAULT_FORMAT": "text",
  
  "TAVILY_DEFAULT_MAX_DEPTH": "1",
  "TAVILY_DEFAULT_MAX_BREADTH": "10",
  "TAVILY_DEFAULT_LIMIT": "25"
}
```

**Estimated tokens per search**: ~4,000-8,000 tokens
**Estimated tokens per crawl**: ~3,000-8,000 tokens

### Medium Context (More Detail)

Best for: Research tasks, when you need more comprehensive results

```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_MAX_RESULTS": "10",
  "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  
  "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
  "TAVILY_DEFAULT_FORMAT": "markdown",
  
  "TAVILY_DEFAULT_MAX_DEPTH": "2",
  "TAVILY_DEFAULT_MAX_BREADTH": "20",
  "TAVILY_DEFAULT_LIMIT": "50"
}
```

**Estimated tokens per search**: ~8,000-15,000 tokens
**Estimated tokens per crawl**: ~10,000-20,000 tokens

### High Context (Maximum Detail)

Best for: Deep research, large context windows (Claude 200K+)

```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "advanced",
  "TAVILY_DEFAULT_MAX_RESULTS": "20",
  "TAVILY_DEFAULT_INCLUDE_IMAGES": "true",
  "TAVILY_DEFAULT_INCLUDE_IMAGE_DESCRIPTIONS": "true",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "true",
  
  "TAVILY_DEFAULT_EXTRACT_DEPTH": "advanced",
  "TAVILY_DEFAULT_FORMAT": "markdown",
  
  "TAVILY_DEFAULT_MAX_DEPTH": "3",
  "TAVILY_DEFAULT_MAX_BREADTH": "50",
  "TAVILY_DEFAULT_LIMIT": "200"
}
```

**Estimated tokens per search**: ~20,000-50,000+ tokens
**Estimated tokens per crawl**: ~30,000-100,000+ tokens

## Key Parameters for Context Control

### Search Tools - Impact on Context Size

| Parameter | Low Context | Medium Context | High Context | Token Impact |
|-----------|-------------|----------------|--------------|--------------|
| `MAX_RESULTS` | 3-5 | 10 | 15-20 | **HIGH** - Each result adds ~500-1,500 tokens |
| `SEARCH_DEPTH` | basic | basic | advanced | **MEDIUM** - Advanced adds ~30% more content |
| `INCLUDE_RAW_CONTENT` | false | false | true | **VERY HIGH** - Can add 10,000+ tokens |
| `INCLUDE_IMAGES` | false | false | true | **LOW** - URLs only, ~100 tokens per image |
| `INCLUDE_IMAGE_DESCRIPTIONS` | false | false | true | **MEDIUM** - ~200-300 tokens per image |

### Extract Tools - Impact on Context Size

| Parameter | Low Context | Medium Context | High Context | Token Impact |
|-----------|-------------|----------------|--------------|--------------|
| `EXTRACT_DEPTH` | basic | basic | advanced | **HIGH** - Advanced can double content size |
| `FORMAT` | text | text/markdown | markdown | **LOW** - Markdown adds minimal overhead |

### Crawl/Map Tools - Impact on Context Size

| Parameter | Low Context | Medium Context | High Context | Token Impact |
|-----------|-------------|----------------|--------------|--------------|
| `MAX_DEPTH` | 1 | 2 | 3+ | **VERY HIGH** - Exponential growth per level |
| `MAX_BREADTH` | 5-10 | 20 | 50+ | **HIGH** - Linear growth per page |
| `LIMIT` | 10-25 | 50 | 100-200 | **VERY HIGH** - Direct multiplier |

## Context Window Sizing Guide

### For Different AI Models

#### Claude Sonnet (200K context)
```json
{
  "TAVILY_DEFAULT_MAX_RESULTS": "10",
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  "TAVILY_DEFAULT_MAX_DEPTH": "2",
  "TAVILY_DEFAULT_LIMIT": "50"
}
```

#### GPT-4 (8K-32K context)
```json
{
  "TAVILY_DEFAULT_MAX_RESULTS": "5",
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  "TAVILY_DEFAULT_MAX_DEPTH": "1",
  "TAVILY_DEFAULT_LIMIT": "25"
}
```

#### GPT-4-Turbo/Claude Opus (128K context)
```json
{
  "TAVILY_DEFAULT_MAX_RESULTS": "8",
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  "TAVILY_DEFAULT_MAX_DEPTH": "2",
  "TAVILY_DEFAULT_LIMIT": "40"
}
```

#### Smaller Models (4K context)
```json
{
  "TAVILY_DEFAULT_MAX_RESULTS": "3",
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
  "TAVILY_DEFAULT_MAX_DEPTH": "1",
  "TAVILY_DEFAULT_LIMIT": "10"
}
```

## Pro Tips for Context Management

### 1. Disable Raw Content by Default
```json
"TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false"
```
This single setting can save **10,000+ tokens per search**. Only enable when you specifically need full HTML content.

### 2. Use Basic Depth First
```json
"TAVILY_DEFAULT_SEARCH_DEPTH": "basic"
```
Start with basic and only use advanced when you need deeper analysis. Basic is usually sufficient for most queries.

### 3. Limit Results Aggressively
```json
"TAVILY_DEFAULT_MAX_RESULTS": "5"
```
Five quality results are often better than 20 mediocre ones, and use 4x less context.

### 4. Keep Crawling Shallow
```json
"TAVILY_DEFAULT_MAX_DEPTH": "1",
"TAVILY_DEFAULT_MAX_BREADTH": "10"
```
Depth grows exponentially. Depth=1 is 10 pages, Depth=2 is 100+ pages, Depth=3 is 1000+ pages.

### 5. Use Text Format for Extraction
```json
"TAVILY_DEFAULT_FORMAT": "text"
```
Text format is cleaner and uses slightly less context than markdown (though the difference is minimal).

### 6. Monitor Your Usage
Watch for signs of context overflow:
- Agent responses getting truncated
- Agent "forgetting" earlier conversation
- Slower response times
- Error messages about context length

### 7. Override When Needed
Remember: These are defaults. You can always override them for specific calls:

```javascript
// Most calls use your minimal defaults (5 results)
tavilySearch({ query: "quick lookup" })

// But override when you need more
tavilySearch({ 
  query: "comprehensive research", 
  max_results: 15,
  search_depth: "advanced"
})
```

## Real-World Examples

### Example 1: Code Assistant (Minimal Context)
```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_MAX_RESULTS": "3",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false"
}
```
**Why**: Code assistants need quick API docs lookups without overwhelming their context.

### Example 2: Research Assistant (Balanced)
```json
{
  "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
  "TAVILY_DEFAULT_MAX_RESULTS": "8",
  "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false"
}
```
**Why**: Research needs comprehensive results but not raw HTML.

### Example 3: Documentation Crawler (Focused)
```json
{
  "TAVILY_DEFAULT_MAX_DEPTH": "2",
  "TAVILY_DEFAULT_MAX_BREADTH": "15",
  "TAVILY_DEFAULT_LIMIT": "50",
  "TAVILY_DEFAULT_EXTRACT_DEPTH": "basic",
  "TAVILY_DEFAULT_FORMAT": "markdown"
}
```
**Why**: Documentation crawling benefits from depth but should stay focused with limits.

### Example 4: News Monitoring (Lightweight)
```json
{
  "TAVILY_DEFAULT_TOPIC": "news",
  "TAVILY_DEFAULT_MAX_RESULTS": "5",
  "TAVILY_DEFAULT_DAYS": "1",
  "TAVILY_DEFAULT_INCLUDE_IMAGES": "false"
}
```
**Why**: News monitoring needs recent, concise updates without heavy content.

## Troubleshooting Context Issues

### "Context length exceeded" errors
**Solution**: Reduce these settings:
1. `MAX_RESULTS`: Cut in half (10 → 5)
2. `INCLUDE_RAW_CONTENT`: Set to `false`
3. `MAX_DEPTH`: Reduce by 1 (2 → 1)
4. `LIMIT`: Cut in half (50 → 25)

### Agent seems to "forget" things
**Solution**: You're likely hitting context limits. Apply the solutions above.

### Searches too slow
**Solution**: 
- Use `basic` instead of `advanced` depth
- Reduce `MAX_RESULTS` to 5 or fewer
- Lower `LIMIT` for crawl operations

### Results too shallow
**Solution**: Your limits might be too aggressive. Try:
- Increase `MAX_RESULTS` by 2-3
- Enable `INCLUDE_RAW_CONTENT` for specific searches (not default)
- Bump `EXTRACT_DEPTH` to `advanced` for important extractions

## Recommended Starting Configuration

If you're unsure where to start, use this balanced configuration:

```json
{
  "mcpServers": {
    "tavily-mcp": {
      "command": "npx",
      "args": ["-y", "@jamie/tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "your-api-key-here",
        
        "TAVILY_DEFAULT_SEARCH_DEPTH": "basic",
        "TAVILY_DEFAULT_MAX_RESULTS": "5",
        "TAVILY_DEFAULT_INCLUDE_IMAGES": "false",
        "TAVILY_DEFAULT_INCLUDE_RAW_CONTENT": "false",
        "TAVILY_DEFAULT_INCLUDE_FAVICON": "false",
        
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

This provides good quality results while keeping context usage reasonable for most AI models. Adjust up or down based on your specific needs and context window size.
