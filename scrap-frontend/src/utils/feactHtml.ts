
async function fetchHTML(path: string) {
    const response = await fetch(path);
    const content = await response.text();
    return content;
}


export default fetchHTML;