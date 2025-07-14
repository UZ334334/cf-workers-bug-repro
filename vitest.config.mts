import { defineWorkersConfig } from '@cloudflare/vitest-pool-workers/config';
import { env } from 'node:process';

export default defineWorkersConfig(() => {
	// get array length from environment variable or default to 100
	var arrayLength = parseInt(env.ARRAY_LENGTH || '100', 10);
	console.log(`Using array length: ${arrayLength}`);
	return {
		test: {
			provide: {
				data: new Array(arrayLength).fill(0),
			},
			poolOptions: {
				workers: {
					wrangler: { configPath: './wrangler.jsonc' },
				},
			},
		},
	};
});
