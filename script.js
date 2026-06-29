// ==========================
// EDIT BAGIAN INI SAJA
// ==========================

const CONFIG = {

groupName : "Gelisah geli geli basah",

subtitle : "WhatsApp Group Invite",

buttonText : "JOIN CHAT",

inviteLink : "https://s.shopee.co.id/110vCVbAQA",

avatar : "avatar.jpg"

};

// ==========================
// JANGAN DIUBAH
// ==========================

document.getElementById("groupName").innerText = CONFIG.groupName;

document.getElementById("subtitle").innerText = CONFIG.subtitle;

document.getElementById("joinBtn").innerText = CONFIG.buttonText;

document.getElementById("joinBtn").href = CONFIG.inviteLink;

document.getElementById("avatar").src = CONFIG.avatar;
