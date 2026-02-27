import 'dotenv/config';

const FILE_ID = process.env.FILE_ID;
const TOKEN = process.env.FIGMA_TOKEN;

async function testFigma() {
    const response = await fetch(`https://api.figma.com/v1/files/${FILE_ID}`, {
        headers: {
            "X-Figma-Token": TOKEN
        }
    });

    const data = await response.json();
    console.log("Projet :", data.name);
}

testFigma();