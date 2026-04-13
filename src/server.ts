import app from "./app";
import config from "./config"; // config/index.ts file use koro

async function main() {
  try {
    const port = config.port || 5000;
    app.listen(port, () => {
      console.log(`Example app listening on port ${port} `);
    });
  } catch (err) {
    console.log(err);
  }
}

main();