(() => {
  const maxUpload = 25 * 1024 * 1024;
  let database;
  function openDatabase() {
    if (database) return database;
    database = new Promise((resolve, reject) => {
      const request = indexedDB.open('upsc-study-atlas', 1);
      request.onupgradeneeded = () => {
        request.result.createObjectStore('state');
        request.result.createObjectStore('files');
      };
      request.onsuccess = () => {
        request.result.onversionchange = () => {
          request.result.close();
          database = undefined;
        };
        resolve(request.result);
      };
      request.onerror = () => reject(request.error);
    }).catch(error => {
      database = undefined;
      throw error;
    });
    return database;
  }

  async function useStore(name, mode, operation) {
    const db = await openDatabase();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(name, mode);
      let result;
      transaction.oncomplete = () => resolve(result);
      transaction.onabort = () => reject(transaction.error ?? new Error('Browser storage transaction stopped.'));
      function callback(fn) {
        return event => {
          try {
            fn(event.target.result);
          } catch (error) {
            reject(error);
            transaction.abort();
          }
        };
      }
      operation(transaction.objectStore(name), value => { result = value; }, callback);
    });
  }

  const metadata = ({id, name, size, uploaded}) => ({id, name, size, uploaded});
  function patchStore(project, {collection, key, value}) {
    return useStore('state', 'readwrite', (store, done, callback) => {
      store.get(project).onsuccess = callback(existing => {
        const data = existing ?? {};
        data[collection] ??= {};
        if (value === null) delete data[collection][key];
        else data[collection][key] = value;
        store.put(data, project);
        done({saved:true});
      });
    });
  }

  async function request(path, options, project) {
    const method = options.method ?? 'GET';
    const [kind, id] = path.split('/');
    const fileKey = project+'/'+id;
    try {
      if (kind === 'state' && method === 'GET') {
        return await useStore('state', 'readonly', (store, done, callback) => {
          store.get(project).onsuccess = callback(data => done(data ?? {}));
        });
      }
      if (kind === 'state' && method === 'PATCH') {
        return await patchStore(project, JSON.parse(options.body));
      }
      if (kind === 'files' && method === 'GET' && !id) {
        return await useStore('files', 'readonly', (store, done, callback) => {
          const files = [];
          const prefix = project+'/';
          const range = IDBKeyRange.bound(prefix, prefix+'\uffff');
          store.openCursor(range).onsuccess = callback(cursor => {
            if (!cursor) {
              done(files.sort((a,b) => b.uploaded.localeCompare(a.uploaded)));
              return;
            }
            files.push(metadata(cursor.value));
            cursor.continue();
          });
        });
      }
      if (kind === 'files' && method === 'POST' && !id) {
        const blob = options.body;
        if (!(blob instanceof Blob) || blob.size < 1 || blob.size > maxUpload) throw new Error('Choose a file between 1 byte and 25 MB.');
        const item = {
          id:crypto.randomUUID(),
          name:decodeURIComponent(options.headers['x-file-name']),
          size:blob.size,
          uploaded:new Date().toISOString(),
          blob
        };
        return await useStore('files', 'readwrite', (store, done, callback) => {
          store.add(item, project+'/'+item.id).onsuccess = callback(() => done(metadata(item)));
        });
      }
      if (kind === 'files' && method === 'DELETE' && id) {
        return await useStore('files', 'readwrite', (store, done, callback) => {
          store.delete(fileKey).onsuccess = callback(() => done({deleted:true}));
        });
      }
      throw new Error('Unsupported browser storage operation.');
    } catch (error) {
      if (error.name === 'QuotaExceededError') throw new Error('Browser storage is full. Download and remove files to free up space.');
      if (['SecurityError','InvalidStateError','UnknownError','AbortError'].includes(error.name)) throw new Error('Browser storage is unavailable. Open the Atlas in a regular browser tab and try again.');
      throw error;
    }
  }

  async function download(project, id) {
    const item = await useStore('files', 'readonly', (store, done, callback) => {
      store.get(project+'/'+id).onsuccess = callback(done);
    });
    if (!item) throw new Error('This file is unavailable in this browser.');
    const url = URL.createObjectURL(item.blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = item.name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  globalThis.studyAtlasStorage = {request, download};
})();
