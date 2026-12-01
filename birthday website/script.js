/* =====================================
   BIRTHDAY WEBSITE - JAVASCRIPT
===================================== */

// PAGE NAVIGATION

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    // Reset NO button message when revisiting
    if (pageId === "page3") {
        document.getElementById("angry-message")
            .classList.remove("show");
    }
}


// NO BUTTON SURPRISE

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("click", function() {

    const angryMessage =
        document.getElementById("angry-message");

    angryMessage.classList.add("show");

    angryMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// THREE PERSONAL GIFTS

const gifts = [

    {
        icon: "💙",
        title: "A Little Note From My Heart",
        message:
        "Some people are simply special, and you are one of them. I hope you always know how much happiness and positivity you bring into the lives of people around you. Never underestimate how wonderful you are. You deserve the very best."
    },

    {
        icon: "😂",
        title: "A Little Reminder!",
        message:
        "Official birthday announcement: You are getting older, but don't worry, your level of craziness is still perfectly maintained! 😂 Keep smiling, keep laughing and please never become too serious. Life is much more fun with your silly side."
    },

    {
        icon: "🎁",
        title: "My Special Wish For You",
        message:
        "My wish for you is simple. May you achieve everything you work hard for. May you find happiness in little things, strength during difficult days and success in everything good you pursue. May this year bring you countless beautiful moments."
    }

];


// OPEN SELECTED GIFT

function openGift(giftNumber) {

    const selectedGift = gifts[giftNumber];

    if (!selectedGift) {
        return;
    }

    document.getElementById("detail-icon").textContent =
        selectedGift.icon;

    document.getElementById("detail-title").textContent =
        selectedGift.title;

    document.getElementById("detail-message").textContent =
        selectedGift.message;

    showPage("page5");
}


// INITIAL PAGE CHECK

document.addEventListener("DOMContentLoaded", function() {

    showPage("page1");

    console.log("Birthday website is ready! 💙");

});