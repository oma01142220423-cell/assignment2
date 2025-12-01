// assignment2.js

const path = require('path');
const fs = require('fs');
const os = require('os');
const { EventEmitter } = require('events');

// 1. Write a function that logs the current file path and directory.
function logCurrentFileAndDir() {
  // Using __filename and __dirname (Node globals)
  console.log({ File: __filename, Dir: __dirname });
}
// Example:
// logCurrentFileAndDir();
// Output Example: { File: '/home/user/project/index.js', Dir: '/home/user/project' }

// 2. Write a function that takes a file path and returns its file name.
function getFileName(filePath) {
  return path.basename(filePath);
}
// Example: getFileName('/user/files/report.pdf') -> 'report.pdf'

// 3. Write a function that builds a path from an object.
function buildPathFromObject(obj) {
  // obj example: { dir: '/folder', name: 'app', ext: '.js' }
  // Use path.format
  return path.format({
    dir: obj.dir,
    name: obj.name,
    ext: obj.ext
  });
}
// Example: buildPathFromObject({dir: '/folder', name: 'app', ext: '.js'}) -> '/folder/app.js'

// 4. Write a function that returns the file extension from a given file path.
function getFileExtension(filePath) {
  return path.extname(filePath);
}
// Example: getFileExtension('/docs/readme.md') -> '.md'

// 5. Write a function that parses a given path and returns its name and ext.
function parsePathNameAndExt(filePath) {
  const parsed = path.parse(filePath);
  return { Name: parsed.name, Ext: parsed.ext };
}
// Example: parsePathNameAndExt('/home/app/main.js') -> { Name: 'main', Ext: '.js' }

// 6. Write a function that checks whether a given path is absolute.
function isAbsolutePath(filePath) {
  return path.isAbsolute(filePath);
}
// Example: isAbsolutePath('/home/user/file.txt') -> true

// 7. Write a function that joins multiple segments.
function joinSegments(...segments) {
  return path.join(...segments);
}
// Example: joinSegments('src', 'components', 'App.js') -> 'src/components/App.js'

// 8. Write a function that resolves a relative path to an absolute one.
function resolveToAbsolute(relPath) {
  return path.resolve(relPath);
}
// Example: resolveToAbsolute('./index.js') -> '/home/user/project/index.js' (depends on cwd)

// 9. Write a function that joins two paths.
function joinTwoPaths(p1, p2) {
  return path.join(p1, p2);
}
// Example: joinTwoPaths('/folder1', 'folder2/file.txt') -> '/folder1/folder2/file.txt'

// 10. Write a function that deletes a file synchronously.
function deleteFileSync(filePath) {
  try {
    fs.unlinkSync(filePath);
    return The file '${filePath}' is deleted.;
  } catch (err) {
    // Return error message to make it explicit
    return Error deleting file '${filePath}': ${err.message};
  }
}
// Example: deleteFileSync('/path/to/file.txt') -> "The file is deleted."

// 11. Write a function that creates a folder synchronously.
function createFolderSync(folderPath) {
  try {
    fs.mkdirSync(folderPath, { recursive: true });
    return 'Success';
  } catch (err) {
    return Error creating folder '${folderPath}': ${err.message};
  }
}
// Example: createFolderSync('./newFolder') -> 'Success'

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.
function setupStartEmitter() {
  const emitter = new EventEmitter();
  emitter.on('start', () => {
    console.log('Welcome event triggered!');
  });
  return emitter;
}
// Example:
// const em = setupStartEmitter();
// em.emit('start'); // logs welcome message

// 13. Emit a custom "login" event with a username parameter.
function setupLoginEmitter() {
  const emitter = new EventEmitter();
  emitter.on('login', (username) => {
    console.log(User logged in: ${username});
  });
  return emitter;
}
// Example:
// const l = setupLoginEmitter();
// l.emit('login', 'Ahmed'); // logs: User logged in: Ahmed

// 14. Read a file synchronously and log its contents.
function readFileSyncAndLog(filePath) {
  try {
    const content = fs.readFileSync(filePath, { encoding: 'utf8' });
    console.log('file content =>', content);
    return content;
  } catch (err) {
    console.error(Error reading file '${filePath}':, err.message);
    throw err;
  }
}
// Example: readFileSyncAndLog('./notes.txt') -> logs content

// 15. Write asynchronously to a file.
async function writeFileAsync(filePath, content) {
  try {
    await fs.promises.writeFile(filePath, content, { encoding: 'utf8' });
    return File written to ${filePath};
  } catch (err) {
    return Error writing file '${filePath}': ${err.message};
  }
}
// Example: await writeFileAsync('./async.txt', 'Async save') -> success message

// 16. Check if a directory exists.
function directoryExists(dirPath) {
  try {
    return fs.existsSync(dirPath) && fs.lstatSync(dirPath).isDirectory();
  } catch (err) {
    return false;
  }
}
// Example: directoryExists('./notes') -> true/false

// 17. Write a function that returns the OS platform and CPU architecture.
function getPlatformAndArch() {
  return { Platform: os.platform(), Arch: os.arch() };
}
// Example: getPlatformAndArch() -> { Platform: 'win32', Arch: 'x64' }

// --------------------- Bonus instructions ---------------------
// Bonus: solve kth-missing-positive-number on LeetCode and put code in bonus.js.
// Below is an implementation (function only). You can copy into a separate file 'bonus.js'.

/*
  LeetCode problem: k-th missing positive number
  Example implementation:
*/
function findKthPositive(arr, k) {
  // arr is sorted strictly increasing
  let missingCount = 0;
  let current = 1;
  let i = 0;
  while (missingCount < k) {
    if (i < arr.length && arr[i] === current) {
      i++;
    } else {
      missingCount++;
      if (missingCount === k) return current;
    }
    current++;
  }
  return current - 1;
}
// Example: findKthPositive([2,3,4,7,11], 5) -> 9

// --------------------- Exports (if used as module) ---------------------
module.exports = {
  logCurrentFileAndDir,
  getFileName,
  buildPathFromObject,
  getFileExtension,
  parsePathNameAndExt,
  isAbsolutePath,
  joinSegments,
  resolveToAbsolute,
  joinTwoPaths,
  deleteFileSync,
  createFolderSync,
  setupStartEmitter,
  setupLoginEmitter,
  readFileSyncAndLog,
  writeFileAsync,
  directoryExists,
  getPlatformAndArch,
  findKthPositive
};

// --------------------- Quick demo when run directly ---------------------
if (require.main === module) {
  console.log('--- Demo outputs ---');

  logCurrentFileAndDir();

  console.log('getFileName:', getFileName('/user/files/report.pdf'));
  console.log('buildPathFromObject:', buildPathFromObject({dir: '/folder', name: 'app', ext: '.js'}));
  console.log('getFileExtension:', getFileExtension('/docs/readme.md'));
  console.log('parsePathNameAndExt:', parsePathNameAndExt('/home/app/main.js'));
  console.log('isAbsolutePath(/home/user):', isAbsolutePath('/home/user'));
  console.log('joinSegments:', joinSegments('src', 'components', 'App.js'));
  console.log('resolveToAbsolute(./):', resolveToAbsolute('./'));
  console.log('joinTwoPaths:', joinTwoPaths('/folder1', 'folder2/file.txt'));

  // create folder demo (will create ./demo_folder in cwd)
  console.log('createFolderSync demo:', createFolderSync('./demo_folder'));

  // write async demo (creates demo_async.txt)
  writeFileAsync('./demo_async.txt', 'Async save').then(res => {
    console.log('writeFileAsync demo:', res);

    // read file synchronously demo:
    try {
      readFileSyncAndLog('./demo_async.txt');
    } catch (e) { /* ignore */ }

    // delete file demo:
    console.log('deleteFileSync demo:', deleteFileSync('./demo_async.txt'));

    // remove demo folder
    try { fs.rmdirSync('./demo_folder'); } catch (e) {}

  });

  // events demo:
  const em1 = setupStartEmitter();
  em1.emit('start'); // logs welcome

  const em2 = setupLoginEmitter();
  em2.emit('login', 'Ahmed');

  console.log('directoryExists for .:', directoryExists('.'));
  console.log('getPlatformAndArch:', getPlatformAndArch());

  console.log('findKthPositive example:', findKthPositive([2,3,4,7,11], 5));
  console.log('--- End demo ---');
}