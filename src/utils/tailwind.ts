import { create } from 'twrnc';
import tailwindConfig from '../../tailwind.config.js';

// Create a singleton instance
const tw = create(tailwindConfig);

export default tw;
