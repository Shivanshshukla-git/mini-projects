const recentKey = "githubExplorer:recentSearched";

export function getRecentSearches(){
    const data = localStorage.getItem(recentKey);
    return data? JSON.parse(data): [];
}

export function saveRecentSearches(username){
    let recent = getRecentSearches();

    recent = recent.filter(item=> item.toLowerCase() !== username.toLowerCase());

    recent.unshift(username);

    recent = recent.slice(0, 6);

    localStorage.setItem(recentKey, JSON.stringify(recent));
}

export function clearRecentSearches(){
    localStorage.removeItem(recentKey);
}