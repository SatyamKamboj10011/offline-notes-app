const DB_NAME = "NotesAppDB";
const DB_VERSION = 1;
const STORE_NAME = "notes";

export function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onupgradeneeded = (event) => {
            const db = event.target.result
           db.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
        }

        request.onsuccess = (event) => {
            resolve(event.target.result);
        }

        request.onerror = (event) => {
            reject(event.target.error);
        }
    })
}

export async function addNote(note){
    const db = await openDB();

    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.add(note);
}

export async function getAllNotes(){
    const db = await openDB();
 
    const tx = db.transaction(STORE_NAME, "readonly")
    const store = tx.objectStore(STORE_NAME)

    return new Promise ((resolve) => {
        const request = store.getAll();

        request.onsuccess = (event) => {
            resolve(event.target.result);
        }
    }
    )
}