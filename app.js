const express = require('express');

const app = express();

app.use((req, res, next) => {
  console.log(req.url, req.method);
  res.send("<p>Welcome here....</p>");
})

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`Server is running on address http://localhost:${PORT}`);
})