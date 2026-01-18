# Figma Component Extraction Scripts

This directory contains scripts for extracting component information from Figma design files.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the root directory with your Figma Personal Access Token:
   ```bash
   cp .env.example .env
   ```

3. Get your Figma token from: https://www.figma.com/developers/api#access-tokens
   - Go to your Figma account settings
   - Navigate to "Personal access tokens"
   - Create a new token
   - Copy the token and paste it in your `.env` file

## Usage

To list all components from the Figma file:

```bash
npm run list-components
```

This will:
- Fetch the Figma file using the API
- Extract all components and component sets
- Display them organized by category
- Save the results to `figma-components.json`

## Output

The script generates:
- Console output with categorized component lists
- `figma-components.json` - A JSON file containing all component data
