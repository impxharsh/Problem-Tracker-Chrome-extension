const bookmarkIconURL = chrome.runtime.getURL("assets/bookmark.png");
const PROBLEM_KEY = "PROBLEM_KEY";

const observer = new MutationObserver(() => {
  addBookmarkButton();
});

observer.observe(document.body, {childList: true, subtree: true});

function onProblemPage(){
  return window.location.pathname.startsWith("/problems/");
}

function addBookmarkButton(){

    if(!onProblemPage() || document.getElementById("add-bookmark-button")) return;

    const bookmarkButton = document.createElement("img");
    bookmarkButton.id = "add-bookmark-button";
    bookmarkButton.src = bookmarkIconURL;
    bookmarkButton.style.height = "30px";
    bookmarkButton.style.width = "30px";
    bookmarkButton.style.cursor = "pointer";

    const problemTitle = document.getElementsByClassName("flex flex-wrap items-start justify-between gap-3")[0];

    if(!problemTitle) return;

    problemTitle.insertAdjacentElement("afterend", bookmarkButton);

    bookmarkButton.addEventListener('click', addNewBookmarkHandler);
}

async function addNewBookmarkHandler(){
   const currentBookmarks = await getCurrentBookmarks();
  const problemUrl = window.location.href;
  const uniqueId = extractProblemId(problemUrl);
  const problemName = document.getElementsByClassName("font-rubik text-fg-grey-primary text-xl leading-[130%] font-bold")[0].innerText;

  if(currentBookmarks.some((bookmark) => bookmark.id == uniqueId)) return;

  const bookmarkobj = {
    id : uniqueId,
    name : problemName,
    url : problemUrl
  }

  const updatedBookmarks = [...currentBookmarks, bookmarkobj];
  chrome.storage.sync.set({[PROBLEM_KEY]: updatedBookmarks}, () => {
    console.log("updated bookmark succesfully to ", updatedBookmarks);
  })
}

function extractProblemId(urlString) {
    try {
        const url = new URL(urlString);
        const segments = url.pathname.split('/');
        const problemsIndex = segments.indexOf('problems');
        
        if (problemsIndex !== -1 && segments[problemsIndex + 1]) {
            return segments[problemsIndex + 1];
        }
        
        return null;
    } catch (error) {
        console.error("Invalid URL provided");
        return null;
    }
}

function getCurrentBookmarks(){
  return new Promise((resolve, reject) => {
    chrome.storage.sync.get([PROBLEM_KEY], (results) => {
      resolve(results[PROBLEM_KEY] || []);
    })
  })
}
