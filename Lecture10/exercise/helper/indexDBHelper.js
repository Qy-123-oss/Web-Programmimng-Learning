export class IndexDBHelper{
    db = null;                  // Instance of database
    databaseName = null;        // Name of database
    version = null;             // Database version
    objStoName = null;          // Name of object store

    constructor(databaseName, version, objStoName, indexObj, successFunc) {
        this.databaseName = databaseName;
        this.version = version;
        this.objStoName = objStoName;

        const request = window.indexedDB.open(databaseName, version);
        request.onerror = e => {
            console.log('Open database failed');
        };

        request.onsuccess = e => {
            this.db = request.result;
            const db = request.result;
            console.log('Open database successfully');
            successFunc(db);
        };

        request.onupgradeneeded = e => {
            const db = request.result;
            if (!db.objectStoreNames.contains(objStoName)) {
                const objectStore = db.createObjectStore(objStoName, { keyPath: 'id' });
                objectStore.createIndex(indexObj.indexName, indexObj.keyPath, indexObj.config)
            }
        };
    }

    createData = data => {
        const request = this.db.transaction([`${this.objStoName}`], 'readwrite')
            .objectStore(`${this.objStoName}`)
            .add(data);
        request.onsuccess = () => {
            console.log('Write data successfully');
        };
        request.onerror = e => {
            console.log('Write data failed', e.target.error);
        }
    };

    updateData = data => {
        const request = this.db.transaction([`${this.objStoName}`], 'readwrite').objectStore(`${this.objStoName}`)
            .put(data);
        request.onsuccess = e => {
            console.log('Update data successfully');
        };

        request.onerror = e => {
            console.log('Update data successfully');
        }
    };

    retrieveData = (id, successFunc) => {
        const transaction = this.db.transaction([`${this.objStoName}`]);
        const objectStore = transaction.objectStore(`${this.objStoName}`);
        const request = objectStore.get(id);

        request.onerror = e => {
            console.log('Read data successfully');
        };

        request.onsuccess = e => {
            if (request.result) {
                successFunc(request.result);
            } else {
                console.log('Read data successfully');
            }
        };
    };

    readAllData = successFunc => {
        const objectStore = this.db.transaction([`${this.objStoName}`], 'readwrite')
            .objectStore(`${this.objStoName}`);

        objectStore.openCursor().onsuccess = e => {
            const cursor = e.target.result;

            if (cursor) {
                successFunc(cursor);
                cursor.continue();
            } else {
                console.log('Read all data successfully');
            }
        };
    };

    fuzzySearchData = (field, keyWord, successFunc) => {
        const objectStore = this.db.transaction([`${this.objStoName}`], 'readwrite')
            .objectStore(`${this.objStoName}`);
        const data = [];
        objectStore.openCursor().onsuccess = e => {
            const cursor = e.target.result;
            if (cursor) {
                if (cursor.value[`${field}`].indexOf(keyWord) >= 0) {
                    data.push(cursor.value);
                }
                cursor.continue();
            } else {
                successFunc(data);
            }
        };
    };

    deleteData = id => {
        const request = this.db.transaction([`${this.objStoName}`], 'readwrite')
            .objectStore(`${this.objStoName}`)
            .delete(id);

        request.onsuccess = e => {
            console.log('Delete data successfully');
        };
    };

    retrieveByIndex = (indexName, searchTerm, successFunc) => {
        const transaction = this.db.transaction([`${this.objStoName}`], 'readonly');
        const store = transaction.objectStore(`${this.objStoName}`);
        const index = store.index(`${indexName}`);
        const request = index.get(`${searchTerm}`);

        request.onsuccess = e => {
            const { result } = e.target;
            console.log(e.target);
            if (result) {
                successFunc(result);
            }
        }
    }
}