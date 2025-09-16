const path = require('path');
const express = require("express");
const userRouter = express.Router();
const rootDir = require('../utils/pathUtils');

userRouter.get("/", (req, res, next) => {
  // if not use rootDir => res.sendFile(path.join(__dirname, '../', 'views', 'home.html'));
  res.sendFile(path.join(rootDir, 'views', 'home.html'));
})

module.exports = userRouter;