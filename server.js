import app from './src/app.js';
import { env } from './src/config/env.js';

app.listen(env.app.port, () => {
  console.log(`Server running at http://localhost:${env.app.port}`);
});
