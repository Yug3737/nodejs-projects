// file: main.js
// author: Yug Patel
// last modified: 26 November 2025

import fs from "fs";
import { existsSync } from "node:fs";
import * as readline from "node:readline/promises";
import { isTypedArray } from "node:util/types";
// file management system
// allows the user to create, read update and delete file.

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

async function ask(question) {
  // rl.question() returns a promise
  const answer = await rl.question(question);
  return answer.trim();
}

async function main() {
  console.log("Welcome to file management system");

  if (!fs.existsSync("files")) {
    fs.mkdirSync("files");
  }

  let userChoice = await ask("Operation (c/u/a/r/d/e): ");
  while (userChoice !== "e") {
    let choices = ["c", "u", "a", "r", "d", "e"];
    console.log(`-------------------------`);

    if (!choices.includes(userChoice)) {
      console.log(
        `Wrong file operation: ${userChoice}. Please Select valid choice`
      );
      console.log(`-------------------------`);
      userChoice = await ask("Operation (c/u/a/r/d/e): ");
      continue;
    }

    if (userChoice === "c") {
      const newFileName = await ask("Enter new file name: ");
      const newFileContent = await ask(`Enter contents for ${newFileName}:`);

      const filePath = `files/${newFileName}`;
      try {
        fs.writeFileSync(filePath, newFileContent);
        console.log(`Created new file at  files/${newFileName} successfully.`);
      } catch (err) {
        console.log(`FMSError: Error when creating new file : ${err}`);
      }
    } else if (userChoice === "u") {
      const oldFileName = await ask("Enter old file name to rewrite: ");
      // Check is a file already exists to rewrite
      if (!fs.existsSync(`files/${oldFileName}`)) {
        console.log(
          `No file named ${oldFileName} exists. Please provide a file that already exists.`
        );
        continue;
      }
      const newContent = await ask(
        `Provide new contents for existing file ${oldFileName}: `
      );
      const filePath = `files/${oldFileName}`;
      try {
        fs.writeFileSync(filePath, newContent);
        console.log(`Updated old file at files/${oldFileName} successfully.`);
      } catch (err) {
        console.log(
          `FMSError: Error when updating old file ${oldFileName} : ${err}`
        );
      }
    } else if (userChoice === "a") {
      const oldFileName = await ask(`Enter file name to append to: `);
      if (!fs.existsSync(`file/${oldFileName}`)) {
        console.log(
          `No file named ${oldFileName} exists. Please provide a file that already exists.`
        );
        continue;
      }
      try {
        const appendContent = await ask(`Enter new content to append: `);
        const filePath = `files/${oldFileName}`;
        fs.appendFileSync(filePath, appendContent);
        console.log(`Successfully appended to file: ${oldFileName}`);
      } catch (err) {
        console.log(`FMSError: Error appending to file: ${err}`);
      }
    } else if (userChoice === "r") {
      const fileName = await ask("Enter file name to read: ");
      if (!fs.existsSync(`files/${fileName}`)) {
        console.log(
          `No file named ${fileName} exists. Please provide a file that already exists.`
        );
        continue;
      }
      const filePath = `files/${fileName}`;
      try {
        fs.readFileSync(filePath);
        console.log(`File contents for ${fileName} ----------------`);
        console.log(fileContents);
      } catch (err) {
        console.log(`FMSError: Erorr reading file: ${fileName}: ${err}`);
      }
    } else if (userChoice === "d") {
      const fileName = await ask("File name to delete: ");
      const filePath = `files/${fileName}`;
      if (!fs.existsSync(filePath)) {
        console.log(
          `File ${filePath} does not exist. Please provide an existing file.`
        );
      }
      try {
        fs.unlinkSync(filePath);
        console.log(`Deleted ${fileName} successfully.`);
      } catch (err) {
        console.log(`FMSError: Erorr deleting file: ${fileName}: ${err}`);
      }
    }
    // new iteration
    userChoice = await ask("Operation (c/u/a/r/d/e): ");
  }

  rl.close();
  console.log("Thank you for using File Management System");
  process.exit(0); // kill the nodejs process
}

main();
