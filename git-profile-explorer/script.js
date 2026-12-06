import { isValidUsername } from "./validation.js";
import { getRecentSearches, clearRecentSearches } from "./storage.js";
import { fetchGitHubProfile, abortActiveRequest } from "./api.js";
import { resultBox, usernameInp, clearBtn, renderRecentSearches, updateclearBtnState, clearRecentDropdown } from "./ui.js";

const form = document.querySelector("form");

function initialize(){
    form.addEventListener("submit", (e)=>{
        e.preventDefault();

        const username = usernameInp.value.trim();
        if(!username || username === ""){
            abortActiveRequest();
            resultBox.textContent = "Please Enter a valid Username";
            return;
        }

        if(!isValidUsername(username)){
            abortActiveRequest();
            resultBox.innerHTML = `<p>Invalid Github Username Format</p>`;
            form.reset();
            return;
        }

        fetchGitHubProfile(username);
        
        form.reset();

        clearRecentDropdown();
    })

    clearBtn.addEventListener("click", ()=>{
        if(getRecentSearches().length === 0) return;

        clearRecentSearches();

        updateclearBtnState();

        clearRecentDropdown();
    })

    document.addEventListener("click", (e)=>{
        if(!e.target.closest(".form-wrapper")){
            clearRecentDropdown();
        }
    })

    updateclearBtnState();
}

usernameInp.addEventListener("focus", ()=>{
    renderRecentSearches(fetchGitHubProfile);
})

initialize();