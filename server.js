const express = require('express');
const app = express();
const port = 3000;

// Serve static files from the 'public' directory
// Since our files are in the root, we'll serve them from there.
// A better practice is to put them in a 'public' folder, but for now this is fine.
app.use(express.static(__dirname));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
