import { saveRecentSearches } from "./storage.js";
import {resultBox, renderProfile, renderRepos, updateclearBtnState} from "./ui.js";

let controller;

async function getJSON(url, options){
    const response = await fetch(url, options);
    if(!response.ok){
        if(response.status === 404) throw new Error(`User not found`);
        if(response.status === 403 || response.status === 429) throw new Error("GitHub rate limit reached. Try again later.");
        throw new Error(`GitHub error (${response.status})`);
    }
    return response.json();
}

export async function fetchGitHubProfile(username){
    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;

    resultBox.innerHTML = `<p>Loading Profile...</p>`;
    try{
        const user = await getJSON(`https://api.github.com/users/${encodeURIComponent(username)}`, {signal});

        const repos = await getJSON(`${user.repos_url}?sort=updated&per_page=5`, {signal});

        saveRecentSearches(username);
        updateclearBtnState();

        resultBox.innerHTML = "";

        renderProfile(user);

        renderRepos(repos);
    }
    catch(err){
        if(err.name === "AbortError") return;
        resultBox.innerHTML = "";
        const error_p = document.createElement("p");
        error_p.textContent = `Error: ${err.message}`;
        error_p.style.color = "red";
        resultBox.appendChild(error_p);
    }
}

export function abortActiveRequest(){
    controller?.abort();
}