import { config } from 'dotenv';
config();

import '@/ai/flows/provide-hints-for-code-questions.ts';
import '@/ai/flows/generate-code-snippets.ts';
import '@/ai/flows/generate-questions-about-code.ts';