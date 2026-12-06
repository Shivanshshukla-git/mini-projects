import { getRecentSearches } from "./storage.js";

export const usernameInp = document.querySelector("#usernameInput");
export const resultBox = document.querySelector("#resultContainer");
export const clearBtn = document.querySelector("#clearBtn");

export function renderProfile(user){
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

export function renderRepos(repos){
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

export function renderRecentSearches(onSelectUser){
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
            onSelectUser(username);  
        })

        recentList.appendChild(item);
    })  

    updateclearBtnState();
}

export function updateclearBtnState(){
    clearBtn.disabled = getRecentSearches().length === 0;
}

export function clearRecentDropdown(){
    document.querySelector("#recentList").innerHTML = "";
}