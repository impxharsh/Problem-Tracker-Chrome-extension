const bookmarkIconURL = chrome.runtime.getURL("assets/bookmark.png");

window.addEventListener("load", addBookmarkButton);

function addBookmarkButton(){
    const bookmarkButton = document.createElement("img");
    bookmarkButton.id = "add-bookmark-button";
    bookmarkButton.src = bookmarkIconURL;
    bookmarkButton.style.height = "30px";
    bookmarkButton.style.width = "30px";


    const problemTitle = document.getElementsByClassName("flex flex-wrap items-start justify-between gap-3")[0];

    problemTitle.insertAdjacentElement("afterend", bookmarkButton);

    bookmarkButton.addEventListener('click', () => {
      alert("problem added succesufully!");
    });
}

