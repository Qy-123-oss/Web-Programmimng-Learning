export class StorageHelper {
    /*dbName = {
        table1:[
            {id:1,},    //first row
            {id:2,},    //second row
            ...
        ],
        table2:[],
        ...
    }*/
    dbName = null;
    storage = null;
    dbObj = null;

    constructor(dbName, isLocal) {
        this.dbName = dbName;
        this.storage = isLocal ? localStorage : sessionStorage;
        this.createDatabase();
    }

    createDatabase = ()=>{
        this.storage.setItem(this.dbName, '{}');
    };

    getDatabase = () => {
        let dbStr = this.storage.getItem(this.dbName);
        if (!dbStr) {
            throw new Error("Can find the database");
        }
        this.dbObj = JSON.parse(dbStr);
    };

    getTable = tableName => {
        this.getDatabase();
        if (!this.dbObj[tableName]) {
            throw new Error("Can find the table in the database");
        }
        return this.dbObj[tableName];
    };

    saveTable = (tableName, tableObj) => {
        this.getDatabase();
        this.dbObj[tableName] = tableObj;
        this.storage.setItem(this.dbName, JSON.stringify(this.dbObj));
    };

    createTable = (tableName)=>{
        this.getDatabase();
        if (!this.dbObj.hasOwnProperty(tableName)) {
            this.dbObj[tableName] = [];
        }
        this.saveTable(tableName, this.dbObj[tableName]);
    };

    getRecord = (tableName, id) => {
        let table = this.getTable(tableName);
        return table.find((item) => {
            return item['id'] === id;
        });
    };

    getRecordIndex = (tableName, id) => {
        let table = this.getTable(tableName);
        return table.findIndex((item) => {
            return item['id'] === id;
        });
    };

    createData = (tableName, obj) => {
        let id = obj.id;
        if (!id) {
            throw new Error("No id attribute");
        }
        let index = this.getRecordIndex(tableName, id);
        if (index !== -1) {
            this.updateData(tableName, obj);
        } else {
            let table = this.getTable(tableName);
            table.push(obj);
            this.saveTable(tableName, table);
        }
    };

    updateData = (tableName, obj) => {
        let id = obj.id;
        if (!id) {
            throw new Error("No id attribute");
        }
        let table = this.getTable(tableName);
        if (table) {
            let index = table.findIndex((item) => {
                return item['id'] === obj.id;
            });
            table[index] = obj;
            this.saveTable(tableName, table);
        }
    };

    retrieveData = (tableName, obj) => {
        let id = obj.id;
        if (!id) {
            throw new Error("No id attribute");
        }
        let table = this.getTable(tableName);
        return table.find((item) => {
            return item.id === obj.id;
        });
    };

    deleteData = (tableName, obj) => {
        let id = obj.id;
        if (!id) {
            throw new Error("No id attribute");
        }
        let table = this.getTable(tableName);
        let index = this.getRecordIndex(tableName, obj.id);
        let newTable = table.splice(index, 1);
        this.saveTable(tableName, newTable);
    };

    retrieveAllData = (tableName) => {
        return this.getTable(tableName);
    }
}