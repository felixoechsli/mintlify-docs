import axios from 'axios';
import { config } from 'dotenv';
import { writeFileSync } from 'fs';

config();

// Extract file ID from Figma URL
const FIGMA_URL = 'https://www.figma.com/design/QacQEAuxJlzoF7Zl2og5DV/UI3--Figma-s-UI-Kit--Community-?node-id=2028-36479&t=9KUDopzG9NwrDOwz-1';
const FILE_ID = 'QacQEAuxJlzoF7Zl2og5DV';

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;

if (!FIGMA_TOKEN) {
  console.error('Error: FIGMA_TOKEN environment variable is not set.');
  console.error('Please create a .env file with your Figma Personal Access Token:');
  console.error('FIGMA_TOKEN=your-token-here');
  console.error('\nTo get a token, visit: https://www.figma.com/developers/api#access-tokens');
  process.exit(1);
}

async function getFigmaFile() {
  try {
    const response = await axios.get(`https://api.figma.com/v1/files/${FILE_ID}`, {
      headers: {
        'X-Figma-Token': FIGMA_TOKEN
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching Figma file:', error.response?.data || error.message);
    process.exit(1);
  }
}

function extractComponents(node, components = [], path = '') {
  const currentPath = path ? `${path} > ${node.name}` : node.name;

  // Check if this node is a component
  if (node.type === 'COMPONENT' || node.type === 'COMPONENT_SET') {
    components.push({
      name: node.name,
      type: node.type,
      path: currentPath,
      id: node.id
    });
  }

  // Recursively process children
  if (node.children && Array.isArray(node.children)) {
    for (const child of node.children) {
      extractComponents(child, components, currentPath);
    }
  }

  return components;
}

function organizeComponentsByCategory(components) {
  const categories = {};

  components.forEach(component => {
    // Extract category from path (usually the top-level frame)
    const pathParts = component.path.split(' > ');
    const category = pathParts.length > 1 ? pathParts[0] : 'Uncategorized';

    if (!categories[category]) {
      categories[category] = [];
    }

    categories[category].push(component);
  });

  return categories;
}

async function main() {
  console.log('Fetching Figma file...');
  const fileData = await getFigmaFile();

  console.log(`File name: ${fileData.name}`);
  console.log('Extracting components...\n');

  const components = extractComponents(fileData.document);
  const categorizedComponents = organizeComponentsByCategory(components);

  console.log(`Found ${components.length} total components\n`);
  console.log('='.repeat(80));

  // Print categorized components
  Object.keys(categorizedComponents).sort().forEach(category => {
    console.log(`\n${category}`);
    console.log('-'.repeat(80));

    categorizedComponents[category].forEach(component => {
      const typeLabel = component.type === 'COMPONENT_SET' ? '[SET]' : '[COMPONENT]';
      console.log(`  ${typeLabel} ${component.name}`);
      if (component.path !== component.name) {
        console.log(`      Path: ${component.path}`);
      }
    });
  });

  // Save to JSON file
  const output = {
    fileName: fileData.name,
    fileId: FILE_ID,
    totalComponents: components.length,
    categories: categorizedComponents,
    allComponents: components
  };

  writeFileSync('figma-components.json', JSON.stringify(output, null, 2));
  console.log('\n' + '='.repeat(80));
  console.log(`\nComponent list saved to: figma-components.json`);
}

main();
