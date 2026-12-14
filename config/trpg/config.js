
const fs = require('fs-extra')
const path = require("path");

async function resetEpubData() {
    try {
        const userPath = path.join(__dirname, "../../asset/trpg/file/")
        await fs.emptyDir(userPath)
    } catch (err) {
        console.log(err)
    }

}

resetEpubData();
setInterval(resetEpubData, 1000*60*60)