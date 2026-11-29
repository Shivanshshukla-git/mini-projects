const form = document.querySelector("form");
const usernameInp = document.querySelector("#usernameInput");
const resultBox = document.querySelector("#resultContainer");
const recentKey = "githubExplorer:recentSearched";
const clearBtn = document.querySelector("#clearBtn");
let controller;
const regexUsername = /^[a-z\d-]{1,39}$/i;

function getRecentSearches(){
    const data = localStorage.getItem(recentKey);
    return data? JSON.parse(data): [];
}

function saveRecentSearches(username){
    let recent = getRecentSearches();

    recent = recent.filter(item=> item.toLowerCase() !== username.toLowerCase());

    recent.unshift(username);

    recent = recent.slice(0, 6);

    localStorage.setItem(recentKey, JSON.stringify(recent));

    updateclearBtnState();
}

function initialize(){
    form.addEventListener("submit", (e)=>{
        e.preventDefault();

        const username = usernameInp.value.trim();
        if(!username || username === ""){
            alert("Please Enter a valid Username");
            return;
        }

        if(!regexUsername.test(username)){
            controller?.abort();
            resultBox.innerHTML = `<p>Invalid Github Username Format</p>`;
            form.reset();
            return;
        }

        fetchGitHubProfile(username);
        
        form.reset();

        document.querySelector("#recentList").innerHTML = "";
    })

    clearBtn.addEventListener("click", ()=>{
        if(getRecentSearches().length === 0) return;

        localStorage.removeItem(recentKey);

        updateclearBtnState();

        document.querySelector("#recentList").innerHTML = "";
    })

    document.addEventListener("click", (e)=>{
        if(!e.target.closest(".form-wrapper")){
            document.querySelector("#recentList").innerHTML = "";
        }
    })

    updateclearBtnState();
}

usernameInp.addEventListener("focus", ()=>{
    renderRecentSearches();
})

async function getJSON(url, options){
    const response = await fetch(url, options);
    if(!response.ok){
        if(response.status === 404) throw new Error(`User not found`);
        if(response.status === 403 || response.status === 429) throw new Error("GitHub rate limit reached. Try again later.");
        throw new Error(`GitHub error (${response.status})`);
    }
    return response.json();
}

async function fetchGitHubProfile(username){
    controller?.abort();
    controller = new AbortController();
    const { signal } = controller;

    resultBox.innerHTML = `<p>Loading Profile...</p>`;
    try{
        const user = await getJSON(`https://api.github.com/users/${encodeURIComponent(username)}`, {signal});

        saveRecentSearches(username);

        const repos = await getJSON(`${user.repos_url}?sort=updated&per_page=5`, {signal});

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

function renderProfile(user){
    resultBox.innerHTML = "";

    const card = document.createElement("div");
    card.className = "profile";

    const img = document.createElement("img");
    img.className = "profile-img";
    img.src = user.avatar_url;
    img.alt = `${user.name || user.login}'s photo`;
    card.appendChild(img);

    const name = document.createElement("h3");
    name.className = "profile-h3";
    name.textContent = user.name || user.login;
    card.appendChild(name);

    if(user.name && user.name !== user.login){
        const usernameGit = document.createElement("h3");
        usernameGit.className = "profile-h3";
        usernameGit.textContent = user.login;
        card.appendChild(usernameGit);
    }

    const bio = document.createElement("p");
    bio.className = "profile-p";
    bio.textContent = user.bio || "No Bio Available";
    card.appendChild(bio);

    const followers = document.createElement("p");
    const strong1 = document.createElement("strong");
    strong1.textContent = "Followers";
    followers.appendChild(strong1);
    followers.className = "profile-h4";
    followers.append(`: ${user.followers}`);
    card.appendChild(followers);

    const following = document.createElement("p");
    const strong2 = document.createElement("strong");
    strong2.textContent = "Following";
    following.appendChild(strong2);
    following.className = "profile-h4";
    following.append(`: ${user.following}`);
    card.appendChild(following);

    const public_repos = document.createElement("h4");
    public_repos.className = "profile-h4";
    public_repos.textContent = `Public Repository: ${user.public_repos ?? 0}`;
    card.appendChild(public_repos);

    const location = document.createElement("p");
    location.className = "profile-p";
    location.textContent = `Location: ${user.location || "Not Specified"}`;
    card.appendChild(location);

    const profileLink = document.createElement("a");
    const strong3 = document.createElement("strong");
    profileLink.target="_blank";
    profileLink.href = user.html_url;
    profileLink.className = "profile-a";
    strong3.textContent = "[Profile Visit]";
    profileLink.appendChild(strong3);
    card.appendChild(profileLink);

    resultBox.appendChild(card);
}

function renderRepos(repos){
    const card2 = document.createElement("div");
    card2.className = "repos";

    const h3 = document.createElement("h3");
    h3.className = "repos-h3";
    h3.textContent = "Latest Repositories";
    card2.appendChild(h3);

    if(repos.length === 0){
        const card2_p = document.createElement("p");
        card2_p.className = "repos-p";
        card2_p.textContent = "No Public Repositories";
        card2.appendChild(card2_p);
    }

    const reposArr = ["repos-one", "repos-two", "repos-three", "repos-four", "repos-five"];

    repos.slice(0, 5).forEach((repo, index)=>{
        const repoBox = document.createElement("div");
        repoBox.className = reposArr[index];

        const repoName = document.createElement("h4");
        repoName.className = "repos-h4";
        repoName.textContent = repo.name;
        repoBox.appendChild(repoName);

        const description = document.createElement("p");
        description.className = "repos-p";
        description.textContent = `Description: ${repo.description || "No Description"}`;
        repoBox.appendChild(description);

        const language = document.createElement("p");
        language.className = "repos-p";
        const strong4 = document.createElement("strong");
        strong4.textContent = "Language: ";
        language.appendChild(strong4);
        language.append(`${repo.language || "Not Specified"}`);
        repoBox.appendChild(language);

        const repo_url = document.createElement("a");
        repo_url.className = "repos-a";
        repo_url.href = repo.html_url;
        repo_url.target = "_blank";
        const strong5 = document.createElement("strong");
        strong5.textContent = "[Visit Repository]";
        repo_url.appendChild(strong5);
        repoBox.appendChild(repo_url);

        card2.appendChild(repoBox);
    })
    resultBox.append(card2);
}

function renderRecentSearches(){
    const recentList = document.querySelector("#recentList");
    const recent = getRecentSearches();

    recentList.innerHTML = "";

    if(recent.length === 0) return;

    recent.forEach(username=>{
        const item = document.createElement("div");
        item.className = "recent-item";
        item.textContent = username;

        item.addEventListener("click", ()=>{
            usernameInp.value = username;
            recentList.innerHTML = "";
            fetchGitHubProfile(username);  
        })

        recentList.appendChild(item);
    })  

    updateclearBtnState();
}

function updateclearBtnState(){
    clearBtn.disabled = getRecentSearches().length === 0;
}

initialize();