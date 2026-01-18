# Figma Components Listing Tool

This repository now includes tooling to extract and list all components from the Figma design file:
**UI3 - Figma's UI Kit (Community)**

## Figma File

- **URL**: https://www.figma.com/design/QacQEAuxJlzoF7Zl2og5DV/UI3--Figma-s-UI-Kit--Community-?node-id=2028-36479&t=9KUDopzG9NwrDOwz-1
- **File ID**: `QacQEAuxJlzoF7Zl2og5DV`

## How to Use (Run Locally)

Since this environment has network restrictions, you'll need to run this on your local machine:

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd mintlify-docs
git checkout claude/list-figma-components-AAJrJ
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your Figma token

The `.env` file already contains your Figma token (it's gitignored for security).

If you need to update it:
```bash
# Edit .env file and add your token
FIGMA_TOKEN=your-figma-token-here
```

To get a Figma token:
1. Go to https://www.figma.com/developers/api#access-tokens
2. Log in to your Figma account
3. Navigate to Settings > Account > Personal access tokens
4. Click "Create new token"
5. Give it a name and click "Create"
6. Copy the token and paste it in your `.env` file

### 4. Run the script

```bash
npm run list-components
```

### 5. View results

The script will:
- Display all components in the console, organized by category
- Save a detailed JSON file: `figma-components.json`

## What the Script Does

The `scripts/list-figma-components.js` script:

1. Connects to the Figma API using your personal access token
2. Fetches the complete file structure
3. Recursively traverses all nodes to find:
   - **COMPONENT** - Individual Figma components
   - **COMPONENT_SET** - Component variants/sets
4. Organizes components by their parent frames (categories)
5. Outputs results in two formats:
   - Console output with hierarchical structure
   - JSON file with complete data

## Example Output

```
Found 247 total components

================================================================================

Buttons
--------------------------------------------------------------------------------
  [COMPONENT_SET] Button
      Path: Components > Buttons > Button
  [COMPONENT] Primary Button
      Path: Components > Buttons > Primary Button

Icons
--------------------------------------------------------------------------------
  [COMPONENT] Arrow Icon
      Path: Components > Icons > Arrow Icon
  [COMPONENT] Settings Icon
      Path: Components > Icons > Settings Icon

...
```

## Files

- `package.json` - Node.js dependencies (axios, dotenv)
- `scripts/list-figma-components.js` - Main extraction script
- `scripts/README.md` - Quick reference guide
- `.env.example` - Template for environment variables
- `.env` - Your actual token (gitignored)
- `.gitignore` - Excludes node_modules, .env, and output files

## Troubleshooting

### "Error: FIGMA_TOKEN environment variable is not set"
Make sure you've created a `.env` file with your token.

### "Error fetching Figma file: 403"
Your token may be invalid or expired. Generate a new one from Figma.

### "Error fetching Figma file: 404"
The file ID might be wrong or you don't have access to the file.

## Next Steps

After running the script locally, you can:
- Review the `figma-components.json` file for complete component data
- Use the component list for documentation
- Integrate component data into your design system
- Parse the JSON for automated tooling
